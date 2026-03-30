import React from 'react';
import Header from '../header/Header';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../footer/Footer';
import Sidebar from '../sidebar/Sidebar';
import './root.css'
const Root = () => {
    const navigation=useNavigation();
    const isLoading = navigation.state === 'loading';
    return (
        <div>
            <Header></Header>
            {isLoading && <div className="loading-overlay">wait untill loading done...</div>}
            <div className='root-main'>
                <Sidebar></Sidebar>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;