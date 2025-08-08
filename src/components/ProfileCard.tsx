import React from 'react';
import profileImage from '../assets/profile-developer.jpg';
import workspaceImage from '../assets/developer-workspace.jpg';

interface Person {
  fullName: string;
  bio: string;
  imgSrc: string;
  profession: string;
}

interface ProfileCardProps {
  person: Person;
  onNameClick: () => void;
  onProfessionClick: () => void;
  viewCount: number;
  currentQuote: string;
}

class ProfileCard extends React.Component<ProfileCardProps> {
  render() {
    const { person, onNameClick, onProfessionClick, viewCount, currentQuote } = this.props;
    
    return (
      <div className="card-elevated rounded-2xl p-8 max-w-md mx-auto transform transition-all duration-500 hover:scale-105 hover-glow">
        {/* Profile Image */}
        <div className="relative mb-6">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden ring-4 ring-primary/20 shadow-elevated">
            <img 
              src={person.imgSrc === 'profile' ? profileImage : workspaceImage} 
              alt={person.fullName}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-glow">
              Online
            </div>
          </div>
        </div>
        
        {/* Profile Info */}
        <div className="text-center space-y-4">
          <h2 
            className="text-2xl font-heading font-bold text-foreground cursor-pointer hover:text-primary transition-colors duration-200"
            onClick={onNameClick}
          >
            {person.fullName}
          </h2>
          
          <p 
            className="text-primary font-semibold cursor-pointer hover:text-primary-glow transition-colors duration-200 inline-block px-3 py-1 rounded-lg bg-primary/10"
            onClick={onProfessionClick}
          >
            {person.profession}
          </p>
          
          <p className="text-muted-foreground leading-relaxed">
            {person.bio}
          </p>
          
          {/* Quote Section */}
          <div className="bg-secondary/50 rounded-lg p-4 border-l-4 border-primary">
            <p className="text-sm italic text-muted-foreground">
              "{currentQuote}"
            </p>
          </div>
          
          {/* Stats */}
          <div className="flex justify-center space-x-6 pt-4 border-t border-border">
            <div className="text-center">
              <div className="text-lg font-bold text-primary">{viewCount}</div>
              <div className="text-xs text-muted-foreground">Profile Views</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-secondary-glow">5</div>
              <div className="text-xs text-muted-foreground">Years Exp</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-tertiary">42</div>
              <div className="text-xs text-muted-foreground">Projects</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ProfileCard;