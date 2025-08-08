import React from 'react';

interface NavbarProps {
  onAboutClick: () => void;
}

class Navbar extends React.Component<NavbarProps> {
  render() {
    const { onAboutClick } = this.props;
    
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-heading font-bold text-xl bg-gradient-primary bg-clip-text text-transparent">
              ProfileDash
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button 
                className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Home
              </button>
              <button 
                className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                onClick={onAboutClick}
              >
                About
              </button>
              <button className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                Contact
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-sm font-semibold">
                JD
              </div>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-muted-foreground hover:text-foreground">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navbar;