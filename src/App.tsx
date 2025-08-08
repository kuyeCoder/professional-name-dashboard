import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from './components/Navbar';
import ProfileCard from './components/ProfileCard';

const queryClient = new QueryClient();

interface Person {
  fullName: string;
  bio: string;
  imgSrc: string;
  profession: string;
}

interface AppState {
  person: Person;
  shows: boolean;
  mountedTime: number;
  viewCount: number;
  currentQuote: string;
  alternativeBio: string;
}

const motivationalQuotes = [
  "Code is poetry written in logic.",
  "The best code is no code at all.",
  "Simplicity is the ultimate sophistication.",
  "First, solve the problem. Then, write the code.",
  "Code never lies, comments sometimes do.",
  "Programs must be written for people to read.",
  "The computer was born to solve problems that did not exist before."
];

class App extends React.Component<{}, AppState> {
  private intervalId: number | null = null;
  private profileRef: React.RefObject<HTMLDivElement>;

  constructor(props: {}) {
    super(props);
    this.profileRef = React.createRef();
    
    this.state = {
      person: {
        fullName: "Kuye Samuel Olamilekan",
        bio: "Full Stack Developer & Open Source Enthusiast with a passion for creating innovative digital solutions. Specializing in React, TypeScript, and modern web technologies.",
        imgSrc: "profile",
        profession: "Ai Software Engineer"
      },
      shows: true,
      mountedTime: 0,
      viewCount: 0,
      currentQuote: motivationalQuotes[0],
      alternativeBio: "Fun fact: John once coded for 24 hours straight during a hackathon and still had energy to debug his coffee machine!"
    };
  }

  componentDidMount() {
    // Start the timer
    this.intervalId = window.setInterval(() => {
      this.setState(prevState => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000);

    // Increment view count on mount
    this.setState(prevState => ({
      viewCount: prevState.viewCount + 1
    }));
  }

  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  toggleProfile = () => {
    this.setState(prevState => {
      const newShows = !prevState.shows;
      
      // If showing profile, increment view count and get new quote
      if (newShows) {
        const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
        return {
          shows: newShows,
          viewCount: prevState.viewCount + 1,
          currentQuote: randomQuote
        };
      }
      
      return { 
        shows: newShows,
        viewCount: prevState.viewCount,
        currentQuote: prevState.currentQuote
      };
    });
  };

  handleNameClick = () => {
    this.setState(prevState => ({
      person: {
        ...prevState.person,
        bio: prevState.person.bio === prevState.alternativeBio 
          ? "Full Stack Developer & Open Source Enthusiast with a passion for creating innovative digital solutions. Specializing in React, TypeScript, and modern web technologies."
          : prevState.alternativeBio
      }
    }));
  };

  handleProfessionClick = () => {
    this.setState(prevState => ({
      person: {
        ...prevState.person,
        imgSrc: prevState.person.imgSrc === "profile" ? "workspace" : "profile"
      }
    }));
  };

  scrollToProfile = () => {
    if (this.profileRef.current) {
      this.profileRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
    }
  };

  formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${remainingSeconds}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    } else {
      return `${remainingSeconds}s`;
    }
  };

  render() {
    const { person, shows, mountedTime, viewCount, currentQuote } = this.state;

    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="min-h-screen bg-background text-foreground">
            <Navbar onAboutClick={this.scrollToProfile} />
            
            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
              <div className="max-w-6xl mx-auto text-center">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-heading font-bold bg-gradient-hero bg-clip-text text-transparent">
                      Profile Dashboard
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                      Interactive React Class Component showcase with live timer, dynamic content, and smooth animations
                    </p>
                  </div>
                  
                  {/* Timer Display */}
                  <div className="bg-secondary/30 rounded-2xl p-6 inline-block border border-border">
                    <div className="text-sm text-muted-foreground mb-2">Component Active Time</div>
                    <div className="text-3xl font-heading font-bold text-primary pulse-slow">
                      {this.formatTime(mountedTime)}
                    </div>
                  </div>
                  
                  {/* Toggle Button */}
                  <div className="space-y-4">
                    <button
                      onClick={this.toggleProfile}
                      className="btn-hero"
                    >
                      {shows ? 'Hide Profile' : 'Show Profile'}
                    </button>
                    <p className="text-sm text-muted-foreground">
                      Profile mounted {this.formatTime(mountedTime)} ago
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Profile Section */}
            <section ref={this.profileRef} className="py-20 px-6">
              <div className="max-w-6xl mx-auto">
                {shows && (
                  <div className="profile-enter-active">
                    <div className="text-center mb-12">
                      <h2 className="text-3xl font-heading font-bold mb-4">
                        Meet the Developer
                      </h2>
                      <p className="text-muted-foreground max-w-2xl mx-auto">
                        Click on the name for a fun fact, or the profession to see the workspace
                      </p>
                    </div>
                    
                    <ProfileCard
                      person={person}
                      onNameClick={this.handleNameClick}
                      onProfessionClick={this.handleProfessionClick}
                      viewCount={viewCount}
                      currentQuote={currentQuote}
                    />
                  </div>
                )}
              </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-border">
              <div className="max-w-6xl mx-auto text-center">
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Built with React Class Components, TypeScript & Tailwind CSS
                  </p>
                  <p classname="text-muted-foreground">
                    Built with ❤️ By KuyeCoder
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Component lifecycle: {this.formatTime(mountedTime)} • Views: {viewCount}
                  </p>
                </div>
              </div>
            </footer>
          </div>
          
          <Toaster />
          <Sonner />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }
}

export default App;
