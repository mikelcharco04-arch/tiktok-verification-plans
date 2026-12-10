import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { PricingPlans } from "@/components/PricingPlans";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: ReactNode }) => <span>{children}</span>,
}));

afterEach(cleanup);

describe("Planes sin una cuenta confirmada", () => {
  it("pide identificar la cuenta en lugar de iniciar el pago", () => {
    const onIdentify = vi.fn();
    const onPay = vi.fn();
    render(<PricingPlans profile={null} onIdentify={onIdentify} onPay={onPay} />);
    fireEvent.click(screen.getByRole("button", { name: "Vincular cuenta Esencial" }));
    expect(onIdentify).toHaveBeenCalledTimes(1);
    expect(onPay).not.toHaveBeenCalled();
  });
});