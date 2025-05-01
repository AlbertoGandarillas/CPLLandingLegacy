export default function Footer() {
  return (
    <>
      <div className="h-20"></div>
      <footer className="fixed bottom-0 left-0 right-0 border-t py-4 bg-muted z-50">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-sm leading-loose md:text-left">
            Powered by ITPI
          </p>
        </div>
      </footer>
    </>
  );
}
