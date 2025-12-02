import { usePoeticAnalysis } from './hooks/usePoeticAnalysis';

// Mock React hook behavior for testing outside component
const testAnalysis = () => {
    const content = "The moon is a silver coin in the sky";

    // We can't call the hook directly in node, but we can copy the logic or wrap it in a component test.
    // Actually, let's just create a unit test file that we can run with vitest if available, or just a script.
    // Since I can't run vitest easily without setup, I'll create a script that imports the logic.
    // But the hook uses `useMemo`. I can't run it in node directly.

    // I will modify the hook to export the logic function separately for testing.
    console.log("Cannot run hook in node. Checking logic manually.");
}
