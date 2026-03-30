import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../utility/addToDB';
import Book from '../../pages/book/Book';

const ReadList = () => {

    const data=useLoaderData();
    const [readList,setReadList]=useState([]);
    const [sort,setSort]=useState("");
    
    useEffect(()=>{
        const storedBookData=getStoredBook();
        const convertedStoredBooks=storedBookData.map(id=>parseInt(id))
        const myReadList=data.filter(book=>convertedStoredBooks.includes(book.bookId));
        setReadList(myReadList)
    },[])

    const handleSort=(type)=>{
        setSort(type)
        if(type==='ratings'){
            const sortByratings=[...readList].sort((a,b)=>a.rating-b.rating);
            setReadList(sortByratings);
        }
        if(type==='pages'){
            const sortBypages=[...readList].sort((a,b)=>a.totalPages-b.totalPages);
            setReadList(sortBypages);
        }
    }
    return (
        <div>
            <Tabs>
    <TabList>
      <Tab>Title 1</Tab>
      <Tab>Title 2</Tab>
    </TabList>

    <TabPanel>
      <h2>Content ante hbe mama {readList.length}</h2>
      <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="btn m-1">Sorted by:{sort?sort:""}</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={()=>handleSort("pages")}><a>Pages</a></li>
    <li onClick={()=>handleSort("ratings")}><a>Ratings</a></li>
  </ul>
</div>
      <div className='flex gap-5 flex-wrap'>
        {
        readList.map(b=><Book key={b.bookId} singlebook={b}></Book>)
        }
      </div>
      
    </TabPanel>
    <TabPanel>
      <h2>COntent ante hbe mama</h2>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default ReadList;