import { fireEvent, render, screen } from '@testing-library/react';
import Post from '.';
import PostComment from '.';

describe('Teste para o componente PostComment', () => {
    it('Deve renderizar o componente corretamente', () => {
        render(<PostComment/>);
        expect(screen.getByText('Comentar')).toBeInTheDocument();
    });
    it('Deve renderizar dois comentários', () => {
        render(<PostComment />);

        const texto = screen.getByTestId('txt-comentario');
        const botao = screen.getByTestId('btn-comentario');

        fireEvent.change(texto, {
            target: {
                value: 'Primeiro comentário'
            }
        });
        fireEvent.click(botao);

        fireEvent.change(texto, {
            target: {
                value: 'Segundo comentário'
            }
        });
        fireEvent.click(botao);

        expect(screen.getByText('Primeiro comentário')).toBeInTheDocument();
        expect(screen.getByText('Segundo comentário')).toBeInTheDocument();
    })
});