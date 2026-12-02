import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    tabBar: {
        backgroundColor: '#fff',
        borderTopWidth: 0,
        height: 68,
        paddingTop: 8,
        paddingBottom: 10,
        elevation: 10,
        shadowColor: '#9DA1B4',
        shadowOpacity: 0.14,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: -3 },
    },
    tabLabel: {
        fontSize: 12,
        fontWeight: '400',
    },
    fabContainer: {
        top: -24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fabCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#5669FF',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#5669FF',
        shadowOpacity: 0.35,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
    },
});
