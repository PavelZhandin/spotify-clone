import React, { JSX, useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Box, Button, CircularProgress, Grid, TextField } from '@mui/material';
import { useRouter } from 'next/navigation';
import { ITrack } from '@/types/track';
import { GetServerSideProps } from 'next';
import axios from 'axios';
import { useInput } from '@/hooks/useInput';

interface IProps {
    serverTrack: ITrack;
}


export default function DetailsPage ({ serverTrack }: IProps):JSX.Element {
    const [track, setTrack] = useState(serverTrack);
    const [isLoading, setIsLoading] = useState(false);
    const username = useInput('');
    const text = useInput('');

    const router = useRouter();

    const handleNavigateToList = (): void => {
        router.push('/tracks')
    }

    async function addComment () {
        try {
           
            const response = await axios.post('http://localhost:5000/tracks/comment', {
                username: username.value,
                text: text.value,
                trackId: track._id,
            });

            setTrack({...track, comments: [...track.comments, response.data]})
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false)
        }
    }
    
    return track ? (
        <MainLayout
                title={`Музыкальная площадка - ${track?.name} - ${track.artist}`}
                keywords= {'Музыка, артисты, '+ track.name + ', ' + track.artist }
        >
            <Button onClick={ handleNavigateToList }>
                К списку
            </Button>

            <Grid container style={{ margin: '20px 0'}}>
                <img src= { track?.picture } width={ 200 } height={ 200 } />

                <div>
                    <h1>Название трека - {track.name}</h1>
                    <h1>Исполнитель  - {track.artist}</h1>
                    <h1>Прослушиваний - {track.listens}</h1>
                </div>
            </Grid>

            <h1>Слова к треку</h1>
            <p>{track?.text}</p>
            <h2>Комментарии</h2>
            <Grid container>
                <TextField 
                    label={'Ваше имя'}
                    fullWidth
                    { ...username }
                    
                />

                <TextField 
                    label={'Комментарий'}
                    fullWidth
                    rows={4}
                    multiline
                    { ...text }
                />
                <Button disabled={ isLoading } onClick={ addComment }>Отправить</Button>
            </Grid>
            <div>
                {track?.comments?.map(comment => 
                    <div key={comment._id}>
                        <div>Автор - {comment.username}</div>
                        <div>Комментарий -{comment.text}</div>
                    </div>
                )}
            </div>
        </MainLayout>
    ) : <Box minHeight='100vh' display='flex' alignItems='center' justifyContent='center'><CircularProgress/></Box>
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
    console.log(params?.id)
    const response = await axios.get('http://localhost:5000/tracks/'+ params?.id)
    const serverTrack = response.data;

    return {
        props: {
            serverTrack,
        }
    }
}
