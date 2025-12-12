import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path as SvgPath } from 'react-native-svg';
import LevelNode from './LevelNode';

const SCREEN_WIDTH = Dimensions.get('window').width;
const NODE_SIZE = 70;
const VERTICAL_SPACING = 100;
const AMPLITUDE = SCREEN_WIDTH * 0.25; // How wide the path swings

// Generate some dummy levels
const LEVELS = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    status: i === 0 ? 'completed' : i === 1 ? 'active' : 'locked',
    type: i % 4 === 0 ? 'star' : i % 4 === 1 ? 'book' : i % 4 === 2 ? 'trophy' : 'headphones',
}));

export default function PathMap() {
    // Pre-calculate positions
    const nodes = LEVELS.map((level, i) => {
        const y = VERTICAL_SPACING * (i + 1);
        // Sine wave pattern
        const x = SCREEN_WIDTH / 2 + Math.sin(i * 0.8) * AMPLITUDE;
        return { ...level, x, y };
    });

    // Generate SVG Path string
    const pathData = nodes.reduce((acc, node, i) => {
        if (i === 0) return `M ${node.x} ${node.y}`;
        // Bezier curve to next point? Or simple line?
        // Let's use simple line for now, or quadratic curve for smoothness
        const prev = nodes[i - 1];

        // Control point for curve
        const cpY = (prev.y + node.y) / 2;
        // const cpX = (prev.x + node.x) / 2; // Linear

        // Simple Q curve: M startX startY Q cpX cpY endX endY
        // A smoother path might need more math, but let's try a simple Line first for robustness
        // Duolingo has a distinct curve.
        // Let's try to curve it.
        return `${acc} L ${node.x} ${node.y}`;
    }, '');

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={{ height: nodes[nodes.length - 1].y + 150, width: SCREEN_WIDTH }}>
                <Svg style={StyleSheet.absoluteFill}>
                    {/* Draw the connecting path line */}
                    <SvgPath
                        d={pathData}
                        stroke="#e5e5e5"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                    />
                </Svg>

                {nodes.map((node) => (
                    <LevelNode
                        key={node.id}
                        status={node.status as any}
                        type={node.type as any}
                        x={node.x}
                        y={node.y}
                        onPress={() => console.log(`Pressed level ${node.id}`)}
                    />
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        paddingBottom: 100,
        alignItems: 'center',
    },
});
