import React from "react";
import { useGetPostsQuery, useDeletePostMutation } from "../features/usersApi";
import { NavLink } from "react-router-dom";
const Read = () => {
     const {data,error,isLoading,isError}   = useGetPostsQuery();
     const [deletePost] = useDeletePostMutation();
     console.log(data);
    return (
        <div className="container mx-auto">
            <div className="d-flex align-items-center justify-content-between mb-4">
                <h2>Read</h2>
                <NavLink className="btn btn-success" to="/create">
                    Add Post
                </NavLink>
            </div>
            <div className="row">
                {isError && <span>{error.error}</span>}
                {isLoading && <span>Loading...</span>}
                {data && data.map((post) => (
                    <div className="col-12 col-sm-6 col-md-4 mb-4" key={post.id}>
                        <div className="card h-100">
                            <div className="card-body">
                                <h5 className="card-title">{post.title}</h5>
                                <h6 className="card-subtitle mb-2 text-muted">Card subtitle</h6>
                                <p className="card-text">{post.id}</p>
                                <button className="btn btn-primary" onClick={() => deletePost(post.id)}>
                                  Delete
                                </button>
                                <NavLink className="btn btn-secondary ms-2" to={`/edit/${post.id}`}>
                                  Edit
                                </NavLink>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Read;