import Navbar from '@/components/Navbar';
import { Player } from '@/components/Player/Player';
import { Container } from '@mui/material';
import Head from 'next/head';
import React from 'react';


interface IProps {
    title?: string;
    children: React.ReactNode;
    description?: string;
    keywords?: string,
}

export default function MainLayout ({ children, title, description, keywords }: IProps) {
  return (
    <>
        <Head>
            <title>{title || 'Музыкальная площадка'}</title>
            <meta name="description" content={ `Музыкальная площадка. Здесь каждый может оставить свой трек и стать знаменитым.` + description || ''}/>
            <meta name="robots" content="index, follow"/>
            <meta name="viewport" content="width=device-width, initial-scale=1"/>
            <meta name="keywords" content={ keywords || "Музыка, треки, артисты"}/>
        </Head>
        <Navbar />
        <Container style={{ margin: '90px 0' }}>
            {children}
        </Container>
        <Player />      
    </>
  )
}
