import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PostComments from ".";

describe("PostComments", () => {
  it("insere dois comentários e limpa o input", async () => {
    const user = userEvent.setup();
    render(<PostComments />);

    const input = screen.getByTestId("input-comentario");
    const botao = screen.getByTestId("btn-adicionar");
    const lista = screen.getByTestId("lista-comentarios");

    await user.type(input, "Primeiro comentário");
    await user.click(botao);

    await user.type(input, "Segundo comentário");
    await user.click(botao);

    const itens = within(lista).getAllByTestId("item-comentario");
    expect(itens).toHaveLength(2);
    expect(itens[0]).toHaveTextContent("Primeiro comentário");
    expect(itens[1]).toHaveTextContent("Segundo comentário");

    expect((input as HTMLTextAreaElement).value).toBe("");
  });
});
