import React, { useState } from 'react';
import axios from "axios";
import { Navigate } from 'react-router-dom';

const inputClass = 'block w-full min-w-0 rounded-md border border-gray-300 px-3 py-2.5 text-base font-normal text-gray-900 placeholder:text-gray-500 focus:border-cyan-500 focus:outline-1 focus:outline-offset-1 focus:outline-cyan-300'
const labelClass = 'mb-1.5 block text-sm font-medium text-gray-700'
const titleLabelClass = 'mt-5 mb-1.5 block text-sm font-medium text-gray-700'

export default function CreateNews() {

    let [ title, setTitle ] = useState('')
    let [ description, setDescription ] = useState('')
    let [ author, setAuthor ] = useState('')
    let [ type, setType ] = useState('')
    let [ errors, setErrors] = useState([])

    let createNew = (e) => {
        e.preventDefault();
        let news = { title, description, author, type }
        axios.post("http://localhost:3000/openapi/v1/news", news)
        .then( () => {
          navigation.navigate("/");
        })
        .catch( (e) => {
          setErrors(Object.keys(e.response.data.message));
          console.log(errors)
        })
    }

  return (

    <section
      aria-labelledby="create-news-heading"
      className="m-auto w-full max-w-3xl rounded-lg border border-gray-300 bg-white p-5 shadow-sm sm:p-8"
    >
      <h1 id="create-news-heading" className="mb-6 border-b border-gray-200 pb-4 text-2xl font-semibold text-cyan-800">
        Create News
      </h1>

      <ul className=' list-disc px-6'>
        { !! errors.length && ( errors.map( (err, i) => {
          return (
            <h6 className=' text-red-600 text-sm mb-2' key={i}>* {err} field is required !</h6>
          )
        } )) }
      </ul>

      <form className="space-y-5" action="" onSubmit={createNew}>
        <div>
          <label className={titleLabelClass}>Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} id="news-title" name="title" type="text" className={inputClass} placeholder="Enter title..." />
        </div>

        <div>
          <label className={labelClass}>Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            id="news-description"
            name="description"
            rows={5}
            className={`${inputClass} resize-y leading-relaxed`}
            placeholder="Enter Description..."
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Author</label>
            <input value={author} onChange={ e => setAuthor(e.target.value)} id="news-author" name="author" type="text" className={inputClass} placeholder="Enter Author..." />
          </div>

          <div>
            <label className={labelClass}>Type</label>
            <div className="flex gap-2">
              <input value={type} onChange={ e => setType(e.target.value)} id="news-type" name="type" type="text" className={inputClass} placeholder="Enter Type..."/>
              
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-gray-200 pt-4">
          <button type="submit" className="w-full rounded-md bg-cyan-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-cyan-600 sm:w-auto">
            Publish news
          </button>
        </div>
      </form>
    </section>
  )
}
