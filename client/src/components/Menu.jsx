
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Menu = ({ cat }) => {
  const [posts, setPosts] = useState([]);
  const location = useLocation();

  const currentPostId = Number(location.pathname.split("/")[2]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`/posts/?cat=${cat}`);
        setPosts(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    if (cat) {
      fetchData();
    }
  }, [cat]);

  return (
    <div className="menu">
      <h1>Other posts you may like</h1>

      {posts
        .filter((post) => post.id !== currentPostId)
        .map((post) => (
          <div className="post" key={post.id}>
            <img src={`/upload/${post.img}`} alt="" />
            <h2>{post.title}</h2>

            <Link to={`/post/${post.id}`}>
              <button>Read More</button>
            </Link>
          </div>
        ))}
    </div>
  );
};

export default Menu;

