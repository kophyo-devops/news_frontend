import React from 'react'

export default function NewsItem({news}) {
    return (
        <>
            <div className="  overflow-hidden rounded-lg border border-gray-300 bg-white p-3 shadow-sm ">
                <div className=" p-6">
                    <h2 className=' text-2xl font-semibold text-cyan-800'>{news.title}</h2>
                    <p className=' text-gray-600 mt-2'>{news.description}
                    </p>
                </div>
                <div className=" px-6 pb-6">
                    <span className=' text-sm text-gray-500'>Published on : {news.createdAt}</span>
                    <div className=" flex justify-between items-center mt-4">
                        <a href="" className=' text-cyan-600 hover:text-cyan-800'>Read More...</a>
                        <div className=" text-sm text-gray-500">Author : {news.author} </div>
                    </div>
                </div>
            </div>
        </>
    )
}
