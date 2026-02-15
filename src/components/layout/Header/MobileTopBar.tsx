import Container from "../Container";

export default function MobileTopBar() {
  return (
    <header className="lg:hidden fixed top-4 left-0 right-0 z-50">
      <Container>
        <div className="
          rounded-2xl
          bg-white/90 backdrop-blur-md
          px-5 py-3
          shadow-sm border border-black/5
          flex items-center
        ">
          <div className="flex-shrink-0">
            <img 
              src="/new_hitcsLogo.png" 
              alt="HITCS" 
              className="h-10 w-auto sm:h-12 lg:h-14" 
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
