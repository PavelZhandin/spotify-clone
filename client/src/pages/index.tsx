import MainLayout from "../components/MainLayout";

export default function Home () {
  return (
        <>
            <MainLayout>
                <main className="center">
                    <h1>Добро пожаловать</h1>
                    <h3>Здесь собраны лучшие треки</h3>
                </main>
            </MainLayout>
            <style>
                {`
                    .center {
                        margin-top: 150px;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                    }`
                }
            </style>
        </>
  );
}
