import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  useAddPostMutation,
  useGetPostQuery,
  useUpdatePostMutation,
} from '../features/usersApi'
const Create = () => {
    const [title, setTitle] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const [addPost, { isLoading: isAdding }] = useAddPostMutation()
    const [updatePost, { isLoading: isUpdating }] = useUpdatePostMutation()
    const [editMode, setEditMode] = useState(false)
    const { id } = useParams()
    const { data: post } = useGetPostQuery(id, { skip: !id })
    console.log(post)
    useEffect(()=>
    {
        if(id && post){        
            setEditMode(true)
            setTitle(post.title)
        }
    },[id, post])
    const handleChange = (e) => {
        setTitle(e.target.value)
        if (error) setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!title.trim()) {
            setError('Title is required')
            return
        }

        try {
            if (editMode) {
                await updatePost({ id, title }).unwrap()
            } else {
                await addPost({ title }).unwrap()
            }
            setTitle('')
            navigate('/')
        } catch (err) {
            console.error('Save failed', err)
            setError('Save failed')
        }
    }

    return (
        <div className="container py-4">
            <h2>{editMode ? 'Edit Post' : 'Create Post'}</h2>
            {error && <div className="alert alert-danger mt-2">{error}</div>}
            <form onSubmit={handleSubmit} className="mt-3">
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Post Title</label>
                    <input
                        id="title"
                        type="text"
                        className="form-control"
                        name="title"
                        value={title}
                        onChange={handleChange}
                        placeholder="Enter post title"
                        aria-label="Post title"
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    {isAdding || isUpdating ? 'Saving…' : editMode ? 'Update' : 'Create'}
                </button>
            </form>
        </div>
    )
}

export default Create