import { Link } from "react-router-dom";

function Home() {
  const posts = [
    { id: 1, title: "React Basics" },
    { id: 2, title: "JSX Explained" },
    { id: 3, title: "Props in React" },
    { id: 4, title: "State Management" },
    { id: 5, title: "React Router" },
  ];

  return (
    <div>
      <h1>Mini Blog App</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <Link to={`/post/${post.id}`}>
            <h3>{post.title}</h3>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;