import Colors from '@/constants/Colors';
import { BookOpen, Headphones, Star, Trophy } from 'lucide-react-native';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

type LevelNodeProps = {
    status: 'locked' | 'active' | 'completed';
    type: 'star' | 'book' | 'headphones' | 'trophy';
    x: number;
    y: number;
    onPress?: () => void;
};

const NODE_SIZE = 70;

export default function LevelNode({ status, type, x, y, onPress }: LevelNodeProps) {

    const getIcon = () => {
        const color = status === 'locked' ? '#aaa' : '#fff';
        const size = 32;
        switch (type) {
            case 'star': return <Star size={size} color={color} fill={color} />;
            case 'book': return <BookOpen size={size} color={color} fill={color} />;
            case 'headphones': return <Headphones size={size} color={color} fill={color} />;
            case 'trophy': return <Trophy size={size} color={color} fill={color} />;
        }
    };

    const getBackgroundColor = () => {
        switch (status) {
            case 'locked': return '#e5e5e5';
            case 'active': return Colors.light.primary; // Green
            case 'completed': return Colors.light.warning; // Gold/Yellow
        }
    };

    const containerStyle = {
        left: x - NODE_SIZE / 2,
        top: y - NODE_SIZE / 2,
        backgroundColor: getBackgroundColor(),
    };

    // 3D effect / Depth
    const depthStyle = {
        backgroundColor: status === 'locked' ? '#ccc' :
            status === 'active' ? '#58a700' : '#cb9b00',
        top: 6, // pushes the "shadow/depth" down
    };

    return (
        <View style={[styles.wrapper, { left: x - NODE_SIZE / 2, top: y - NODE_SIZE / 2 }]}>
            {/* pseudo 3d depth layer */}
            <View style={[styles.node, depthStyle]} />

            {/* Actual clickable node */}
            <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
                <View style={[styles.node, { backgroundColor: getBackgroundColor() }]}>
                    {getIcon()}
                    {status === 'active' && (
                        <View style={styles.crownContainer}>
                            {/* Simplified crown/stars indicator */}
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        width: NODE_SIZE,
        height: NODE_SIZE + 6, // + depth
    },
    node: {
        width: NODE_SIZE,
        height: NODE_SIZE,
        borderRadius: NODE_SIZE / 2,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
    },
    crownContainer: {
        position: 'absolute',
        top: -10,
        right: -5,
    }
});
