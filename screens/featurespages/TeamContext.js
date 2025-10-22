// screenfolder/lofeaturepages/TeamContext.js
import React, { createContext, useContext, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

const TeamContext = createContext();

export const useTeams = () => {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error('useTeams must be used within TeamProvider');
  }
  return context;
};

export const TeamProvider = ({ children }) => {
  const [teams, setTeams] = useState([
    {
      id: '1',
      name: 'Lions Basketball Team',
      sport: 'Basketball',
      teamType: 'select',
      ageGroup: '13to18',
      location: 'Downtown',
      avatar: <Ionicons name="basketball" size={40} color="#FF9500" />,
      lastMessage: 'Ready for the match?',
      time: '2:30 PM',
      unread: 2,
    },
    {
      id: '2',
      name: 'Eagles Soccer Squad',
      sport: 'Soccer',
      teamType: 'local',
      ageGroup: 'under13',
      location: 'West Side',
      avatar: <Ionicons name="football" size={40} color="#1E90FF" />,
      lastMessage: 'Training session...',
      time: '11:20 AM',
      unread: 5,
    }
  ]);

  const addTeam = (newTeam) => {
    setTeams(prev => [...prev, newTeam]);
  };

  const updateTeamChat = (teamId, chatData) => {
    setTeams(prev => 
      prev.map(team => 
        team.id === teamId 
          ? { ...team, ...chatData }
          : team
      )
    );
  };

  return (
    <TeamContext.Provider value={{ teams, addTeam, updateTeamChat }}>
      {children}
    </TeamContext.Provider>
  );
};