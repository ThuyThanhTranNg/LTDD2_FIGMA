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
        paddingVertical: 12,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#120D26',
    },
    searchIconBtn: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#F2F2F6',
        borderRadius: 25,
        marginHorizontal: 20,
        padding: 4,
        marginBottom: 16,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 22,
    },
    tabButtonActive: {
        backgroundColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    tabText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#9CA3AF',
        letterSpacing: 0.5,
    },
    tabTextActive: {
        color: '#5669FF',
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 24,
        gap: 14,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 10,
        shadowColor: '#5669FF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    cardImage: {
        width: 80,
        height: 80,
        borderRadius: 14,
        marginRight: 14,
    },
    cardBody: {
        flex: 1,
        justifyContent: 'center',
    },
    cardDate: {
        fontSize: 12,
        fontWeight: '600',
        color: '#5669FF',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#120D26',
        lineHeight: 20,
        marginBottom: 6,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cardLocation: {
        fontSize: 12,
        color: '#747688',
        marginLeft: 4,
        flex: 1,
    },
});
