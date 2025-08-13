import { JSX, useRef } from "react";

interface IProps {
    file: File | string;
    setFile: Function;
    accept: string;
    children: React.ReactNode;
}

export function FileUpload ({ file, setFile, accept, children }: IProps): JSX.Element {
    const ref = useRef<HTMLInputElement>(null);
    
    const handleUploadFile = (event: React.ChangeEvent<HTMLInputElement>): void =>{
        setFile(event.target.files?.[0]);
    }

    return (
        <div onClick={ ()=> ref?.current?.click()}>
            <input
                onChange={ handleUploadFile }
                type='file'
                accept={ accept }
                style={{ display:'none' }}
                ref={ref}
            />
            {children}
        </div>
    );
}
