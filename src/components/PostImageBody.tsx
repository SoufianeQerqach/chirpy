import "./PostImageBody.css";

interface PostImageBodyProps {
  content: string;
  imageUrl: string;
  imageAlt?: string;
}

export function PostImageBody({
  content,
  imageUrl,
  imageAlt = "",
}: PostImageBodyProps) {
  return (
    <div className="post-image-body">
      <p className="post-image-body__caption">{content}</p>
      <figure className="post-image-body__figure">
        <img
          className="post-image-body__img"
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
        />
      </figure>
    </div>
  );
}
