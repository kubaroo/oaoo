import { prisma } from '../lib/prisma';

export class EventService {
  // 일정 목록 조회
  static async getEvents(userId: string, startDate?: Date, endDate?: Date) {
    try {
      console.log('📅 EventService.getEvents 호출:', { userId, startDate, endDate });
      
      const whereClause: any = { 
        userId,
      };

      // 날짜 범위 필터링
      if (startDate && endDate) {
        whereClause.AND = [
          {
            OR: [
              {
                startDate: {
                  gte: startDate,
                  lte: endDate,
                },
              },
              {
                endDate: {
                  gte: startDate,
                  lte: endDate,
                },
              },
              {
                AND: [
                  { startDate: { lte: startDate } },
                  { endDate: { gte: endDate } },
                ],
              },
            ],
          },
        ];
      }

      console.log('📅 Prisma 쿼리 조건:', JSON.stringify(whereClause, null, 2));

      const events = await prisma.event.findMany({
        where: whereClause,
        orderBy: {
          startDate: 'asc',
        },
      });

      console.log('📅 조회된 일정 수:', events.length);
      console.log('📅 조회된 일정 목록:', events.map(e => ({ 
        id: e.id, 
        title: e.title, 
        startDate: e.startDate,
        endDate: e.endDate 
      })));

      return {
        success: true,
        events,
      };
    } catch (error) {
      console.error('❌ Get events error:', error);
      return {
        success: false,
        message: '일정 조회 중 오류가 발생했습니다.',
      };
    }
  }

  // 일정 생성
  static async createEvent(userId: string, eventData: any) {
    try {
      console.log('📅 EventService.createEvent 호출:', { userId, eventData });
      
      const event = await prisma.event.create({
        data: {
          userId,
          title: eventData.title,
          description: eventData.description,
          startDate: new Date(eventData.startDate),
          endDate: new Date(eventData.endDate),
          isAllDay: eventData.isAllDay || false,
          location: eventData.location,
          color: eventData.color || '#2196F3',
          isRecurring: eventData.isRecurring || false,
          recurringType: eventData.recurringType,
          recurringEndDate: eventData.recurringEndDate
            ? new Date(eventData.recurringEndDate)
            : null,
          hasReminder: eventData.hasReminder || false,
          reminderMinutes: eventData.reminderMinutes,
        },
      });

      console.log('📅 일정 생성 완료:', { 
        id: event.id, 
        title: event.title, 
        startDate: event.startDate,
        endDate: event.endDate 
      });

      return {
        success: true,
        message: '일정이 생성되었습니다.',
        event,
      };
    } catch (error) {
      console.error('❌ Create event error:', error);
      return {
        success: false,
        message: '일정 생성 중 오류가 발생했습니다.',
      };
    }
  }

  // 일정 수정
  static async updateEvent(eventId: string, userId: string, eventData: any) {
    try {
      // 권한 확인
      const existingEvent = await prisma.event.findUnique({
        where: { id: eventId },
      });

      if (!existingEvent || existingEvent.userId !== userId) {
        return {
          success: false,
          message: '일정을 찾을 수 없거나 권한이 없습니다.',
        };
      }

      const event = await prisma.event.update({
        where: { id: eventId },
        data: {
          title: eventData.title,
          description: eventData.description,
          startDate: eventData.startDate
            ? new Date(eventData.startDate)
            : undefined,
          endDate: eventData.endDate ? new Date(eventData.endDate) : undefined,
          isAllDay: eventData.isAllDay,
          location: eventData.location,
          color: eventData.color,
          isRecurring: eventData.isRecurring,
          recurringType: eventData.recurringType,
          recurringEndDate: eventData.recurringEndDate
            ? new Date(eventData.recurringEndDate)
            : null,
          hasReminder: eventData.hasReminder,
          reminderMinutes: eventData.reminderMinutes,
        },
      });

      return {
        success: true,
        message: '일정이 수정되었습니다.',
        event,
      };
    } catch (error) {
      console.error('Update event error:', error);
      return {
        success: false,
        message: '일정 수정 중 오류가 발생했습니다.',
      };
    }
  }

  // 일정 삭제
  static async deleteEvent(eventId: string, userId: string) {
    try {
      // 권한 확인
      const existingEvent = await prisma.event.findUnique({
        where: { id: eventId },
      });

      if (!existingEvent || existingEvent.userId !== userId) {
        return {
          success: false,
          message: '일정을 찾을 수 없거나 권한이 없습니다.',
        };
      }

      await prisma.event.delete({
        where: { id: eventId },
      });

      return {
        success: true,
        message: '일정이 삭제되었습니다.',
      };
    } catch (error) {
      console.error('Delete event error:', error);
      return {
        success: false,
        message: '일정 삭제 중 오류가 발생했습니다.',
      };
    }
  }

  // 특정 일정 조회
  static async getEventById(eventId: string, userId: string) {
    try {
      const event = await prisma.event.findFirst({
        where: {
          id: eventId,
          userId,
        },
      });

      if (!event) {
        return {
          success: false,
          message: '일정을 찾을 수 없습니다.',
        };
      }

      return {
        success: true,
        event,
      };
    } catch (error) {
      console.error('Get event error:', error);
      return {
        success: false,
        message: '일정 조회 중 오류가 발생했습니다.',
      };
    }
  }
}

