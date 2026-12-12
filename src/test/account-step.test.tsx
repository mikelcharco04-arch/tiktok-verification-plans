import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AccountStep } from "@/components/AccountStep";
import type { TikTokProfile } from "@/lib/tiktok-profile";

afterEach(cleanup);

const profile: TikTokProfile = {
  username: "tiktok", displayName: "TikTok", avatarUrl: "", biography: "Make Your Day",
  followers: 97_400_000, following: 2, likes: 470_300_000, videos: 1512, verified: true,
};

describe("Confirmación de la cuenta", () => {
  it("busca el usuario sin confirmar automáticamente el perfil", () => {
    const onSearch = vi.fn();
    const onConfirm = vi.fn();
    render(<AccountStep username="tiktok" valid checking={false} error={null} profile={null} onUsernameChange={vi.fn()} onSearch={onSearch} onConfirm={onConfirm} onChangeAccount={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Buscar mi cuenta" }));
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("confirma explícitamente el perfil encontrado antes de continuar", () => {
    const onConfirm = vi.fn();
    const onChangeAccount = vi.fn();
    render(<AccountStep username="tiktok" valid checking={false} error={null} profile={profile} onUsernameChange={vi.fn()} onSearch={vi.fn()} onConfirm={onConfirm} onChangeAccount={onChangeAccount} />);
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Sí, esta es mi cuenta" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Buscar otra cuenta" }));
    expect(onChangeAccount).toHaveBeenCalledTimes(1);
  });

  it("no busca un usuario inválido ni permite duplicar una búsqueda pendiente", () => {
    const onSearch = vi.fn();
    const props = { username: "a", valid: false, checking: false, error: null, profile: null, onUsernameChange: vi.fn(), onSearch, onConfirm: vi.fn(), onChangeAccount: vi.fn() };
    const { rerender } = render(<AccountStep {...props} />);
    fireEvent.submit(screen.getByLabelText("Usuario de TikTok").closest("form")!);
    expect(onSearch).not.toHaveBeenCalled();
    rerender(<AccountStep {...props} username="tiktok" valid checking />);
    fireEvent.submit(screen.getByLabelText("Usuario de TikTok").closest("form")!);
    expect(onSearch).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Usuario de TikTok")).toBeDisabled();
  });

  it("borra el usuario y devuelve el foco al campo", () => {
    const onUsernameChange = vi.fn();
    render(<AccountStep username="tiktok" valid checking={false} error={null} profile={null} onUsernameChange={onUsernameChange} onSearch={vi.fn()} onConfirm={vi.fn()} onChangeAccount={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Borrar usuario" }));
    expect(onUsernameChange).toHaveBeenCalledWith("");
    expect(screen.getByLabelText("Usuario de TikTok")).toHaveFocus();
  });

  it("permite reintentar una búsqueda que falló sin confirmar el perfil", () => {
    const onSearch = vi.fn();
    const onConfirm = vi.fn();
    render(<AccountStep username="tiktok" valid checking={false} error="No pudimos conectar con TikTok." profile={null} onUsernameChange={vi.fn()} onSearch={onSearch} onConfirm={onConfirm} onChangeAccount={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Volver a buscar" }));
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onConfirm).not.toHaveBeenCalled();
  });

});