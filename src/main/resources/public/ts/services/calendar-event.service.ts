import {ng} from 'entcore'
import {http, HttpResponse} from "entcore-toolkit";

export interface ICalendarEventService {
    fetchCalendarEvents(calendarId: string, startDate?: string, endDate?: string): Promise<HttpResponse>;
    deleteCalendarEventAndBookings(calendarId: string, eventId: string, deleteAllBookings?: boolean, isExternal?: boolean,
                                   deleteAllRecurrence?: boolean): Promise<HttpResponse>;
}

export const calendarEventService: ICalendarEventService = {
    async fetchCalendarEvents(calendarId: string, startDate?: string, endDate?: string): Promise<HttpResponse> {
        let urlParam: string = '';
        if (startDate && endDate) {
            urlParam = `?startDate=${startDate}&endDate=${endDate}`;
        }
        return http.get(`/calendar/${calendarId}/events${urlParam}`);
    },

    async deleteCalendarEventAndBookings(calendarId: string, eventId: string, deleteAllBookings?: boolean, isExternal?: boolean,
                                         deleteAllRecurrence?: boolean): Promise<HttpResponse> {
        const params: string[] = [];
        if (deleteAllBookings) {
            params.push(`deleteBookings=${deleteAllBookings}`);
        }
        if (isExternal) {
            params.push(`url=${isExternal}`);
        }
        // Backend deletes every occurrence of the recurrence, including those not loaded in the current view
        if (deleteAllRecurrence) {
            params.push('deleteAllRecurrence=true');
        }
        const urlParam: string = params.length ? `?${params.join('&')}` : '';
        return http.delete(`/calendar/${calendarId}/event/${eventId}${urlParam}`);
    }
};

export const CalendarEventService = ng.service('CalendarEventService', function(): ICalendarEventService { return calendarEventService; });