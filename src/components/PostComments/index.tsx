import { FormEvent, useState } from "react";
import styles from "./PostComments.module.css";
import Comment from "../../models/Comment";

export default function PostComments() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [tempComment, setTempComment] = useState("");

  function handleAddComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = tempComment.trim();
    if (!value) return; // evita inserir vazio
    const newComment = new Comment(comments.length, value);
    setComments((prev) => [...prev, newComment]);
    setTempComment(""); // limpa textarea
  }

  return (
    <div>
      <ul data-testid="lista-comentarios" className={styles["post-comments"]}>
        {comments.map(({ comment, id }) => (
          <li
            data-testid="item-comentario"
            className={styles["post-comment"]}
            key={id}
          >
            <p className={styles["post-comment-content"]}>{comment}</p>
          </li>
        ))}
      </ul>

      <form onSubmit={handleAddComment} className={styles["post-comments-form"]}>
        <textarea
          data-testid="input-comentario"
          value={tempComment}
          onChange={(e) => setTempComment(e.target.value)}
          required
          className={styles["post-comments-form-textarea"]}
        />
        <button
          data-testid="btn-adicionar"
          type="submit"
          className={styles["post-comments-form-button"]}
        >
          Comentar
        </button>
      </form>

      {/* contador opcional (útil para assert se quiser) */}
      <span data-testid="total" style={{ display: "none" }}>
        {comments.length}
      </span>
    </div>
  );
}
