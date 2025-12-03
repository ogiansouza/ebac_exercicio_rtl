import { fireEvent, render, screen } from '@testing-library/react'
import Post from '.'
import PostComment from '.'

describe('Teste para o PostComment', () => {
    test('Deve renderizar corretamente', () => {
        render(<PostComment/>)
        expect(screen.getByText('Comentar')).toBeInTheDocument()
    })

    test('Deve adicionar comentários', () => {
        render(<PostComment/>)
        fireEvent.change(screen.getByTestId('textarea'), {
            target: {
                value: 'Comentário adicionado'
            }
        })
        fireEvent.click(screen.getByTestId('botao'));
    
        fireEvent.change(screen.getByTestId('textarea'), {
            target: {
                value: 'Segundo comentário adicionado'
            }
        })
        fireEvent.click(screen.getByTestId('botao'));

        expect(screen.getAllByTestId('elemento-li')).toHaveLength(2)
    })
})