import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { CakeMascot } from "@features/Auth/presentation/molecules/CakeMascot";
import { useMascot } from "@features/Auth/presentation/molecules/CakeMascot/useMascot";
import { PasswordInput } from "@features/Auth/presentation/molecules/PasswordInput";

function Form() {
  const { mascot, formProps, setPasswordVisible } = useMascot();
  return (
    <form {...formProps}>
      <CakeMascot {...mascot} />
      <input aria-label="Email" type="email" />
      <PasswordInput aria-label="Password" onVisibleChange={setPasswordVisible} />
    </form>
  );
}

it("watches the email, covers its eyes for the password and peeks when it is shown", async () => {
  const user = userEvent.setup();
  const { container } = render(<Form />);
  const pose = () => container.querySelector("[data-pose]")?.getAttribute("data-pose");

  expect(pose()).toBe("idle");
  await user.click(screen.getByLabelText("Email"));
  expect(pose()).toBe("watch");
  await user.click(screen.getByLabelText("Password"));
  expect(pose()).toBe("cover");
  await user.click(screen.getByRole("button", { name: "Show password" }));
  expect(pose()).toBe("peek");
});
