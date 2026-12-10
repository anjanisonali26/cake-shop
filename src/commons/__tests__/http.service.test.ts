import { ApiError, HttpService } from "@commons/services/http.service";

const fetchMock = jest.fn();
const http = new HttpService();

const reply = (status: number, body: unknown) => ({
  status,
  ok: status < 400,
  json: async () => body,
});

beforeEach(() => {
  global.fetch = fetchMock;
  fetchMock.mockReset();
});

afterEach(() => jest.useRealTimers());

describe("HttpService", () => {
  it("returns the data of a successful response", async () => {
    fetchMock.mockResolvedValue(reply(200, { success: true, data: [1] }));
    await expect(http.get("/all-products")).resolves.toEqual([1]);
  });

  it("sends the token as-is, without a Bearer prefix", async () => {
    fetchMock.mockResolvedValue(reply(200, { success: true, data: {} }));
    await http.post("/checkout", { cartId: "c" }, { token: "abc" });
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe("abc");
  });

  it("keeps the API message and field errors", async () => {
    const errors = [{ error: "email", message: "Email is required!" }];
    fetchMock.mockResolvedValue(reply(400, { success: false, message: "Invalid Input!", errors }));
    await expect(http.post("/login", {})).rejects.toMatchObject({
      message: "Invalid Input!",
      status: 400,
      fieldErrors: errors,
    });
  });

  it("hides server details on a 500", async () => {
    fetchMock.mockResolvedValue(reply(500, { success: false, message: "stack trace" }));
    await expect(http.get("/x")).rejects.toThrow("Something went wrong on our side. Please try again.");
  });

  it("explains a network failure", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    const error = await http.get<never>("/x").catch((caught: ApiError) => caught);
    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(0);
  });

  it("retries a rate-limited request", async () => {
    jest.useFakeTimers();
    fetchMock
      .mockResolvedValueOnce(reply(429, null))
      .mockResolvedValue(reply(200, { success: true, data: "ok" }));
    const result = http.get("/x");
    await jest.advanceTimersByTimeAsync(1_200);
    await expect(result).resolves.toBe("ok");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not retry when told not to", async () => {
    fetchMock.mockResolvedValue(reply(429, null));
    await expect(http.post("/login", {}, { retry: false })).rejects.toMatchObject({ status: 429 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
