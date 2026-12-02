import { StyleSheet } from 'react-native';

const BLUE = '#5669FF';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'flex-end',
    },
    previewWrapper: {
        flex: 2.7,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingHorizontal: 32,
        paddingTop: 12,
        overflow: 'hidden',
    },
    phoneFrame: {
        width: '100%',
        maxWidth: 270,
        height: '95%',
        backgroundColor: '#fff',
        borderTopLeftRadius: 34,
        borderTopRightRadius: 34,
        borderWidth: 8,
        borderBottomWidth: 0,
        borderColor: '#EAEFF8',
        paddingHorizontal: 14,
        paddingTop: 10,
        shadowColor: '#505588',
        shadowOpacity: 0.08,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    phoneStatusBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    phoneTime: {
        fontSize: 10,
        fontWeight: '700',
        color: '#120D26',
    },
    phoneStatusIcons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    phoneHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    phoneHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    phoneHeaderTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#120D26',
    },
    monthRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        marginBottom: 10,
    },
    monthTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#120D26',
    },
    weekDaysRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    weekDayText: {
        flex: 1,
        textAlign: 'center',
        fontSize: 9,
        fontWeight: '500',
        color: '#120D26',
    },
    calendarGrid: {
        gap: 4,
    },
    calendarRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dayCell: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dayBadge: {
        width: 20,
        height: 20,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dayText: {
        fontSize: 9,
        color: '#120D26',
        fontWeight: '500',
    },
    dayMuted: {
        color: '#C0C4D6',
    },
    dayActiveText: {
        color: '#fff',
        fontWeight: '700',
    },
    agendaSection: {
        marginTop: 12,
        gap: 8,
    },
    agendaHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 2,
    },
    agendaDatePill: {
        backgroundColor: '#EEF0FF',
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 3,
        alignItems: 'center',
    },
    agendaDateMonth: {
        fontSize: 7,
        color: BLUE,
        fontWeight: '600',
    },
    agendaDateNum: {
        fontSize: 10,
        color: BLUE,
        fontWeight: '700',
    },
    agendaDateTitle: {
        fontSize: 9,
        fontWeight: '700',
        color: '#120D26',
    },
    agendaCard: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        padding: 8,
        gap: 8,
    },
    agendaAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#fff',
    },
    agendaCardInfo: {
        flex: 1,
    },
    agendaTime: {
        fontSize: 8,
        color: 'rgba(255,255,255,0.85)',
    },
    agendaTitle: {
        fontSize: 10,
        fontWeight: '600',
        color: '#fff',
        marginTop: 1,
    },
    card: {
        flex: 1,
        backgroundColor: BLUE,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingHorizontal: 24,
        paddingTop: 34,
        paddingBottom: 16,
    },
    title: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '700',
        textAlign: 'center',
        lineHeight: 30,
    },
    subtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        textAlign: 'center',
        marginTop: 14,
        lineHeight: 20,
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 28,
    },
    skipText: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 16,
    },
    nextText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    dotsContainer: {
        flexDirection: 'row',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.4)',
        marginHorizontal: 4,
    },
    dotActive: {
        backgroundColor: '#fff',
    },
});
