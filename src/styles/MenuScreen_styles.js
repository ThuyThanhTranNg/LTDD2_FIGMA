import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingTop: 20,
        justifyContent: 'space-between',
    },
    profileRow: {
        marginBottom: 24,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginBottom: 10,
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    menuList: {
        flex: 1,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
    },
    menuLabel: {
        marginLeft: 14,
        fontSize: 15,
        color: '#374151',
    },
    badge: {
        marginLeft: 'auto',
        backgroundColor: '#F59E0B',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },
    badgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    upgradeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#CCFBF1',
        borderRadius: 12,
        paddingVertical: 12,
        marginBottom: 20,
    },
    upgradeText: {
        marginLeft: 8,
        color: '#0F766E',
        fontWeight: '700',
    },
});