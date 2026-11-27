import React, { useEffect, useState } from 'react'
import NewsItem from '../components/NewsItem';

export default function Home() {

  let [newsData, setNewsData] = useState([])

  useEffect(() => {
    let fetchData = async () => {
      let response = await fetch("http://localhost:3000/openapi/v1/news");

      if (response.ok) {
        let data = await response.json();
        setNewsData(data.message)
      }

    }
    fetchData();
  }, [])

  return (
    <>
      <div className=" space-y-3">
        <div className=" mx-auto p-8">
          <div className=" space-y-6">

            {!! newsData.length && ( newsData.map( news => (
              <NewsItem news={news} key={news._id}/>
            )))}

          </div>
        </div>
      </div>
    </>
  )
}
