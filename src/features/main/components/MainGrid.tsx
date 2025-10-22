import React from 'react';
import { FreeDraggableGrid } from './FreeDraggableGrid';

interface MainGridProps {
  userId?: string;
  isLoggedIn: boolean;
  customSettings?: any;
  onOpenMemo?: () => void;
  onOpenGoal?: () => void;
  onOpenCalendar?: () => void;
  onOpenAiChat?: () => void;
  onOpenDiary?: () => void;
  onMenuPress?: () => void;
}

export const MainGrid: React.FC<MainGridProps> = ({
  userId,
  isLoggedIn,
  customSettings,
  onOpenMemo,
  onOpenGoal,
  onOpenCalendar,
  onOpenAiChat,
  onOpenDiary,
  onMenuPress,
}) => {
  return (
    <FreeDraggableGrid
      userId={userId}
      isLoggedIn={isLoggedIn}
      customSettings={customSettings}
      onOpenMemo={onOpenMemo}
      onOpenGoal={onOpenGoal}
      onOpenCalendar={onOpenCalendar}
      onOpenAiChat={onOpenAiChat}
      onOpenDiary={onOpenDiary}
      onMenuPress={onMenuPress}
    />
  );
};
