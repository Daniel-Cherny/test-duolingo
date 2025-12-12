import Colors from '@/constants/Colors';
import { Flame, Heart, Hexagon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

// You can create a simple type for the header props if dynamic
export default function TopHeader() {
    return (
        <View style={styles.container}>
            <View style={styles.item}>
                {/* Flag placeholder - normally an image */}
                <View style={styles.flagContainer}>
                    <Text>🇪🇸</Text>
                </View>
            </View>

            <View style={styles.item}>
                <Flame size={24} color={Colors.light.danger} fill={Colors.light.danger} />
                <Text style={[styles.text, { color: Colors.light.danger }]}>1</Text>
            </View>

            <View style={styles.item}>
                <Hexagon size={24} color={Colors.light.secondary} fill={Colors.light.secondary} />
                <Text style={[styles.text, { color: Colors.light.secondary }]}>1170</Text>
            </View>

            <View style={styles.item}>
                <Heart size={24} color={Colors.light.danger} fill={Colors.light.danger} />
                <Text style={[styles.text, { color: Colors.light.danger }]}>∞</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    flagContainer: {
        width: 32,
        height: 24,
        backgroundColor: '#eee',
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
    }
});
