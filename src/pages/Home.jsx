import React, { useEffect, useState } from 'react'
import NewsItem from '../components/NewsItem';
import { useLocation } from 'react-router-dom';
import Pagination from '../components/Pagination';

export default function Home() {

  let [newsData, setNewsData] = useState([]);

  let location = useLocation();
  let search = new URLSearchParams(location.search);
  let page = search.get("page") ?? "1";

  useEffect(() => {
    let fetchData = async () => {
      let response = await fetch(`http://localhost:3000/openapi/v1/news?page=${page}`);

      if (response.ok) {
        let data = await response.json();
        console.log(data);
        setNewsData(data.news)
      }

    }
    fetchData();
  }, [page])

  // currentPage | nextPage | previousPage | loopLinks

  let dataLink = {
    previousPage : true ,
    nextpage : true,
    currentPage : 1,
    loopLinks : [
      { loopNumber : 1} ,
      { loopNumber : 2} ,
      { loopNumber : 3} ,
      { loopNumber : 4} ,
      { loopNumber : 5} ,
    ]
  }

  return (
    <>
      <div className=" space-y-3">
        <div className=" mx-auto p-8">
          <div className=" space-y-6">

            {!! newsData.length && ( newsData.map( news => (
              <NewsItem news={news} key={news._id}/>
            )))}

            <Pagination links={dataLink}/>

          </div>
        </div>
      </div>
    </>
  )
}
