import Colors from '@/constants/Colors';
import { FileText } from 'lucide-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SectionHeader() {
    return (
        <View style={[styles.container, { backgroundColor: Colors.light.danger }]}>
            <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>SECTION 2, UNIT 1</Text>
                <Text style={styles.unitTitle}>Ask how people are</Text>
            </View>
            <TouchableOpacity style={styles.guideButton}>
                <FileText size={20} color={Colors.light.danger} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 16,
        marginTop: 16,
        marginBottom: 24,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 4, // for android
        // To confirm Duolingo style: usually flat with "border data", but here I'll use shadow for ease or verify border bottom.
        // Actually Duolingo 2024 uses a "depth" effect which is basically borderBottomWidth.
        borderBottomWidth: 4,
        borderBottomColor: '#d63b3b', // darker shade of danger
    },
    sectionTitle: {
        color: '#ffc8c8', // lighter red/pink text
        fontSize: 13,
        fontWeight: '800',
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    unitTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    guideButton: {
        width: 44,
        height: 44,
        backgroundColor: '#fff',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomWidth: 4,
        borderBottomColor: '#e5e5e5',
    }
});
