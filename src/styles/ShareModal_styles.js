import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(18, 13, 38, 0.5)',
        justifyContent: 'flex-end',
    },
    backdropDismiss: {
        flex: 1,
    },
    sheet: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 38,
        borderTopRightRadius: 38,
        paddingHorizontal: 24,
        paddingTop: 12,
        paddingBottom: 28,
    },
    dragHandle: {
        width: 26,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#B2B2B2',
        alignSelf: 'center',
        marginBottom: 18,
    },
    title: {
        fontSize: 24,
        fontWeight: '600',
        color: '#120D26',
        marginBottom: 22,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: 20,
        marginBottom: 26,
    },
    shareItem: {
        width: '23%',
        alignItems: 'center',
    },
    iconTile: {
        width: 46,
        height: 46,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    shareLabel: {
        fontSize: 12,
        color: '#3C3E56',
        textAlign: 'center',
    },
    cancelButton: {
        height: 54,
        borderRadius: 15,
        backgroundColor: '#EEEEEF',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 14,
    },
    cancelText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#5C5B6E',
        letterSpacing: 0.8,
    },
});
