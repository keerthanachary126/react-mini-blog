import { useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();

  const posts = [
    {
      id: 1,
      title: "React Basics",
      content: "React is a JavaScript library for building UI."
    },
    {
      id: 2,
      title: "JSX Explained",
      content: "JSX allows writing HTML inside JavaScript."
    },
    {
      id: 3,
      title: "Props in React",
      content: "Props are used to pass data."
    },
    {
      id: 4,
      title: "State Management",
      content: "State stores component data."
    },
    {
      id: 5,
      title: "React Router",
      content: "React Router enables navigation."
    }
  ];

  const post = posts.find(
    (item) => item.id === Number(id)
  );

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}

export default PostDetail;