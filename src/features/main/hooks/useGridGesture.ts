import { useRef } from 'react';
import { Animated, Vibration } from 'react-native';
import { PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import { findNearestGridPosition } from '../utils/gridUtils';
import { GridItem } from '../types/grid';

export const useGridGesture = (
  isEditMode: boolean,
  setDraggedItem: (id: string | null) => void,
  updateItemPosition: (id: string, x: number, y: number) => void
) => {
  const animatedValues = useRef<{
    [key: string]: { x: Animated.Value; y: Animated.Value };
  }>({});

  const handleGestureEvent = (item: GridItem) => {
    if (!isEditMode) return undefined;

    return Animated.event(
      [
        {
          nativeEvent: {
            translationX: animatedValues.current[item.id]?.x || new Animated.Value(0),
            translationY: animatedValues.current[item.id]?.y || new Animated.Value(0),
          },
        },
      ],
      { useNativeDriver: false }
    );
  };

  const handleGestureStateChange = (
    event: PanGestureHandlerGestureEvent,
    item: GridItem
  ) => {
    if (!isEditMode) return;

    const { state, translationX, translationY } = event.nativeEvent;

    // Gesture started
    if (state === 2) {
      Vibration.vibrate(50);
      setDraggedItem(item.id);
    }

    // Gesture ended
    if (state === 5) {
      const newX = item.x + translationX;
      const newY = item.y + translationY;

      const nearest = findNearestGridPosition(newX, newY);

      // Animate to nearest position
      Animated.spring(animatedValues.current[item.id].x, {
        toValue: nearest.x,
        useNativeDriver: false,
      }).start();

      Animated.spring(animatedValues.current[item.id].y, {
        toValue: nearest.y,
        useNativeDriver: false,
      }).start();

      updateItemPosition(item.id, nearest.x, nearest.y);
      setDraggedItem(null);
    }
  };

  const initializeAnimatedValue = (item: GridItem) => {
    if (!animatedValues.current[item.id]) {
      animatedValues.current[item.id] = {
        x: new Animated.Value(item.x),
        y: new Animated.Value(item.y),
      };
    }
  };

  const getAnimatedStyle = (item: GridItem) => {
    initializeAnimatedValue(item);
    
    return {
      transform: [
        { translateX: animatedValues.current[item.id].x },
        { translateY: animatedValues.current[item.id].y },
      ],
    };
  };

  return {
    animatedValues: animatedValues.current as { [key: string]: { x: Animated.Value; y: Animated.Value } },
    handleGestureEvent,
    handleGestureStateChange,
    initializeAnimatedValue,
    getAnimatedStyle,
  };
};

