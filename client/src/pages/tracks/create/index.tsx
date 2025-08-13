import { FileUpload } from "@/components/CreationSteps/FileUpload";
import MainLayout from "@/components/MainLayout";
import { StepWrapper } from "@/components/StepWrapper";
import { useInput } from "@/hooks/useInput";
import { Button, Grid, TextField } from "@mui/material";
import axios from "axios";
import { useRouter } from "next/router";
import { JSX, useState } from "react";

function CreatePage () {
    const [activeStep, setActiveStep] = useState(0);
    const [picture, setPicture] = useState(null);
    const [audio, setAudio] = useState(null);
    const name = useInput('');
    const artist = useInput('');
    const text = useInput('');
    const router = useRouter();


    const handleGoNext = () =>{
        if (activeStep !== 2) {
            setActiveStep(prev => prev + 1)
        } else {
            const formData = new FormData();
            formData.append('name', name.value);
            formData.append('artist', artist.value);
            formData.append('text', text.value);
            formData.append('picture', picture);
            formData.append('audio', audio);

            axios.post('http://localhost:5000/tracks', formData)
            .then(()=> router.push('tracks'));
        }
    }

    const handleGoBack = () => {
        if (activeStep !== 0) {
            setActiveStep(prev => prev - 1)
        }
    }

    const renderStep = (): JSX.Element | null =>{
        let step;

        switch(activeStep) {
            case 0: 
                step = <Grid container direction={'column'} style={{'padding' : 20}}>
                    <TextField
                        {...name}
                        style={{ marginTop:'10px' }}
                        label={"Название трека"}
                    />
                    <TextField
                        {...artist}
                        style={{ marginTop:'10px' }}
                        label={"Имя исполнителя"}
                    />
                    <TextField
                        {...text}
                        style={{ marginTop:'10px' }}
                        label={"Слова к треку"}
                        multiline
                        rows={3}
                    />
                </Grid>
                    break;
            case 1: 
               step = <FileUpload file={''} setFile={setPicture} accept="image/*">
                            <Button>Загрузите изображение</Button>
                        </FileUpload>
                    break;
            case 2: 
                step = <FileUpload file={''} setFile={setAudio} accept="audio/*">
                            <Button>Загрузите аудио</Button>
                        </FileUpload>
                    break;
            default: 
            step = null;
        }

        return step;
    }


    return (
        <MainLayout>
            <StepWrapper activeStep={activeStep}>
                {renderStep()}
            </StepWrapper>
            <Grid container justifyContent={'space-between'}>
                <Button disabled={activeStep === 0} onClick={ handleGoBack }>Назад</Button>
                <Button disabled={activeStep === 3} onClick={ handleGoNext }>Далее</Button>
            </Grid>
        </MainLayout>
    )
}

export default CreatePage;
