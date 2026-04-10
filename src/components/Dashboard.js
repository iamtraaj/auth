import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const posts = [
    { id: 1, image: "https://picsum.photos/200/200", caption: "First post!" },
    { id: 2, image: "https://picsum.photos/200/201", caption: "Hello world" },
    {
      id: 3,
      image: "https://picsum.photos/200/202",
      caption: "React is fun!",
    },
  ];

  return (
    <div className="container mt-5">
      <div className="d-flex align-items-center mb-4">
        <img
          src="https://picsum.photos/200/204"
          alt="profile"
          className="rounded-circle me-3"
        />
        <div>
          <h4>{currentUser?.username}</h4>
          <p>{currentUser?.email}</p>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <h5>Recent Posts</h5>
      <div className="row">
        {posts.map((post) => (
          <div key={post.id} className="col-4 mb-3">
            <div className="card">
              <img src={post.image} className="card-img-top" alt="post" />
              <div className="card-body">
                <p className="card-text">{post.caption}</p>
                <button className="btn btn-primary btn-sm me-2">Like</button>
                <button className="btn btn-outline-secondary btn-sm">
                  Comment
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
