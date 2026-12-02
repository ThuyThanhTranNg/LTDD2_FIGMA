import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 14,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: '#120D26',
    },
    menuButton: {
        padding: 4,
    },
    listContent: {
        paddingHorizontal: 22,
        paddingTop: 8,
        paddingBottom: 28,
        gap: 20,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 14,
    },
    avatar: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#F3F4F6',
    },
    itemBody: {
        flex: 1,
    },
    topLine: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 10,
    },
    messageText: {
        flex: 1,
        fontSize: 14,
        lineHeight: 21,
        color: '#3C3E56',
    },
    senderName: {
        fontWeight: '700',
        color: '#120D26',
    },
    timeText: {
        fontSize: 12,
        color: '#747688',
        marginTop: 2,
    },
    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginTop: 12,
    },
    rejectButton: {
        flex: 1,
        height: 36,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: 105,
    },
    rejectButtonText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#706E8F',
    },
    acceptButton: {
        flex: 1,
        height: 36,
        borderRadius: 6,
        backgroundColor: '#5669FF',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: 105,
    },
    acceptButtonText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#FFFFFF',
    },
    statusBadgeAccepted: {
        marginTop: 10,
        alignSelf: 'flex-start',
        backgroundColor: '#EEF0FF',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 6,
    },
    statusTextAccepted: {
        fontSize: 12,
        fontWeight: '600',
        color: '#5669FF',
    },
    statusBadgeRejected: {
        marginTop: 10,
        alignSelf: 'flex-start',
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 6,
    },
    statusTextRejected: {
        fontSize: 12,
        fontWeight: '500',
        color: '#747688',
    },
});
