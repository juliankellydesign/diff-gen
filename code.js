"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// This plugin generates a realistic code diff with syntax highlighting
console.log('=== DIFF PLUGIN LOADING ===');
try {
    figma.showUI(__html__, { width: 240, height: 120 });
    console.log('UI shown successfully');
}
catch (error) {
    console.error('Error showing UI:', error);
}
// Sample diff data - in a real plugin you might pull this from an API or let users customize
const diffData = {
    fileName: "components/Button.tsx",
    oldFileName: "components/Button.tsx",
    additions: 3,
    deletions: 2,
    lines: [
        { type: "normal", lineOld: 1, lineNew: 1, content: "import React from 'react';" },
        { type: "normal", lineOld: 2, lineNew: 2, content: "import { ButtonProps } from './types';" },
        { type: "normal", lineOld: 3, lineNew: 3, content: "import './Button.css';" },
        { type: "normal", lineOld: 4, lineNew: 4, content: "import { classNames } from '../utils/classnames';" },
        { type: "normal", lineOld: 5, lineNew: 5, content: "" },
        { type: "normal", lineOld: 6, lineNew: 6, content: "interface ButtonComponentProps extends ButtonProps {" },
        { type: "normal", lineOld: 7, lineNew: 7, content: "  variant?: 'primary' | 'secondary' | 'ghost';" },
        { type: "normal", lineOld: 8, lineNew: 8, content: "  size?: 'small' | 'medium' | 'large';" },
        { type: "normal", lineOld: 9, lineNew: 9, content: "  disabled?: boolean;" },
        { type: "normal", lineOld: 10, lineNew: 10, content: "  loading?: boolean;" },
        { type: "normal", lineOld: 11, lineNew: 11, content: "  icon?: React.ReactNode;" },
        { type: "normal", lineOld: 12, lineNew: 12, content: "  fullWidth?: boolean;" },
        { type: "normal", lineOld: 13, lineNew: 13, content: "}" },
        { type: "normal", lineOld: 14, lineNew: 14, content: "" },
        { type: "normal", lineOld: 15, lineNew: 15, content: "const Button: React.FC<ButtonComponentProps> = ({" },
        { type: "normal", lineOld: 16, lineNew: 16, content: "  children," },
        { type: "normal", lineOld: 17, lineNew: 17, content: "  onClick," },
        { type: "normal", lineOld: 18, lineNew: 18, content: "  variant = 'primary'," },
        { type: "normal", lineOld: 19, lineNew: 19, content: "  size = 'medium'," },
        { type: "normal", lineOld: 20, lineNew: 20, content: "  disabled = false," },
        { type: "normal", lineOld: 21, lineNew: 21, content: "  loading = false," },
        { type: "normal", lineOld: 22, lineNew: 22, content: "  icon," },
        { type: "normal", lineOld: 23, lineNew: 23, content: "  fullWidth = false," },
        { type: "normal", lineOld: 24, lineNew: 24, content: "  className," },
        { type: "normal", lineOld: 25, lineNew: 25, content: "  ...rest" },
        { type: "normal", lineOld: 26, lineNew: 26, content: "}) => {" },
        { type: "normal", lineOld: 27, lineNew: 27, content: "  const [isPressed, setIsPressed] = React.useState(false);" },
        { type: "normal", lineOld: 28, lineNew: 28, content: "" },
        { type: "normal", lineOld: 29, lineNew: 29, content: "  const handleClick = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {" },
        { type: "removed", lineOld: 30, lineNew: null, content: "    if (disabled || loading) {" },
        { type: "added", lineOld: null, lineNew: 30, content: "    if (disabled || loading) {" },
        { type: "added", lineOld: null, lineNew: 31, content: "      e.stopPropagation();" },
        { type: "normal", lineOld: 31, lineNew: 32, content: "      e.preventDefault();" },
        { type: "normal", lineOld: 32, lineNew: 33, content: "      return;" },
        { type: "normal", lineOld: 33, lineNew: 34, content: "    }" },
        { type: "normal", lineOld: 34, lineNew: 35, content: "    onClick?.(e);" },
        { type: "normal", lineOld: 35, lineNew: 36, content: "  }, [disabled, loading, onClick]);" },
        { type: "normal", lineOld: 36, lineNew: 37, content: "" },
        { type: "normal", lineOld: 37, lineNew: 38, content: "  const handleMouseDown = () => setIsPressed(true);" },
        { type: "normal", lineOld: 38, lineNew: 39, content: "  const handleMouseUp = () => setIsPressed(false);" },
        { type: "normal", lineOld: 39, lineNew: 40, content: "  const handleMouseLeave = () => setIsPressed(false);" },
        { type: "normal", lineOld: 40, lineNew: 41, content: "" },
        { type: "normal", lineOld: 41, lineNew: 42, content: "  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';" },
        { type: "normal", lineOld: 42, lineNew: 43, content: "  " },
        { type: "normal", lineOld: 43, lineNew: 44, content: "  const variantStyles = {" },
        { type: "normal", lineOld: 44, lineNew: 45, content: "    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500'," },
        { type: "normal", lineOld: 45, lineNew: 46, content: "    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500'," },
        { type: "normal", lineOld: 46, lineNew: 47, content: "    ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500'" },
        { type: "normal", lineOld: 47, lineNew: 48, content: "  };" },
        { type: "normal", lineOld: 48, lineNew: 49, content: "  " },
        { type: "normal", lineOld: 49, lineNew: 50, content: "  const sizeStyles = {" },
        { type: "normal", lineOld: 50, lineNew: 51, content: "    small: 'px-3 py-1.5 text-sm'," },
        { type: "normal", lineOld: 51, lineNew: 52, content: "    medium: 'px-4 py-2 text-base'," },
        { type: "normal", lineOld: 52, lineNew: 53, content: "    large: 'px-6 py-3 text-lg'" },
        { type: "normal", lineOld: 53, lineNew: 54, content: "  };" },
        { type: "normal", lineOld: 54, lineNew: 55, content: "" },
        { type: "normal", lineOld: 55, lineNew: 56, content: "  const buttonClasses = classNames(" },
        { type: "normal", lineOld: 56, lineNew: 57, content: "    baseStyles," },
        { type: "normal", lineOld: 57, lineNew: 58, content: "    variantStyles[variant]," },
        { type: "normal", lineOld: 58, lineNew: 59, content: "    sizeStyles[size]," },
        { type: "normal", lineOld: 59, lineNew: 60, content: "    fullWidth && 'w-full'," },
        { type: "removed", lineOld: 60, lineNew: null, content: "    (disabled || loading) && 'opacity-50 cursor-not-allowed'," },
        { type: "added", lineOld: null, lineNew: 61, content: "    (disabled || loading) && 'opacity-60 cursor-not-allowed'," },
        { type: "normal", lineOld: 61, lineNew: 62, content: "    isPressed && 'transform scale-95'," },
        { type: "normal", lineOld: 62, lineNew: 63, content: "    className" },
        { type: "normal", lineOld: 63, lineNew: 64, content: "  );" },
        { type: "normal", lineOld: 64, lineNew: 65, content: "" },
        { type: "normal", lineOld: 65, lineNew: 66, content: "  return (" },
        { type: "normal", lineOld: 66, lineNew: 67, content: "    <button" },
        { type: "normal", lineOld: 67, lineNew: 68, content: "      className={buttonClasses}" },
        { type: "normal", lineOld: 68, lineNew: 69, content: "      onClick={handleClick}" },
        { type: "normal", lineOld: 69, lineNew: 70, content: "      disabled={disabled || loading}" },
        { type: "normal", lineOld: 70, lineNew: 71, content: "      onMouseDown={handleMouseDown}" },
        { type: "normal", lineOld: 71, lineNew: 72, content: "      onMouseUp={handleMouseUp}" },
        { type: "normal", lineOld: 72, lineNew: 73, content: "      onMouseLeave={handleMouseLeave}" },
        { type: "normal", lineOld: 73, lineNew: 74, content: "      {...rest}" },
        { type: "normal", lineOld: 74, lineNew: 75, content: "    >" },
        { type: "normal", lineOld: 75, lineNew: 76, content: "      {loading ? (" },
        { type: "normal", lineOld: 76, lineNew: 77, content: "        <span className=\"mr-2\">" },
        { type: "normal", lineOld: 77, lineNew: 78, content: "          <LoadingSpinner size={size} />" },
        { type: "normal", lineOld: 78, lineNew: 79, content: "        </span>" },
        { type: "normal", lineOld: 79, lineNew: 80, content: "      ) : (" },
        { type: "normal", lineOld: 80, lineNew: 81, content: "        <>" },
        { type: "normal", lineOld: 81, lineNew: 82, content: "          {icon && <span className=\"mr-2\">{icon}</span>}" },
        { type: "normal", lineOld: 82, lineNew: 83, content: "          {children}" },
        { type: "normal", lineOld: 83, lineNew: 84, content: "        </>" },
        { type: "normal", lineOld: 84, lineNew: 85, content: "      )}" },
        { type: "normal", lineOld: 85, lineNew: 86, content: "    </button>" },
        { type: "normal", lineOld: 86, lineNew: 87, content: "  );" },
        { type: "normal", lineOld: 87, lineNew: 88, content: "};" },
        { type: "normal", lineOld: 88, lineNew: 89, content: "" },
        { type: "normal", lineOld: 89, lineNew: 90, content: "Button.displayName = 'Button';" },
        { type: "normal", lineOld: 90, lineNew: 91, content: "" },
        { type: "normal", lineOld: 91, lineNew: 92, content: "export default Button;" },
        { type: "normal", lineOld: 92, lineNew: 93, content: "export type { ButtonComponentProps };" }
    ]
};
// Set up message handler
console.log('Setting up message handler...');
figma.ui.onmessage = (msg) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('=== MESSAGE RECEIVED ===');
    console.log('Raw message:', JSON.stringify(msg));
    // Check if msg exists and has properties
    if (!msg) {
        console.error('Message is null or undefined');
        return;
    }
    console.log('Message type:', msg.type);
    if (msg.type === 'generate-unified-diff' || msg.type === 'generate-split-diff') {
        console.log('Valid message type detected:', msg.type);
        figma.notify('Generating diff...');
        // Load all required fonts
        try {
            console.log('Starting font loading...');
            yield Promise.all([
                figma.loadFontAsync({ family: "Inter", style: "Regular" }),
                figma.loadFontAsync({ family: "Roboto Mono", style: "Regular" })
            ]);
            console.log('Fonts loaded successfully');
            if (msg.type === 'generate-unified-diff') {
                console.log('Executing generateUnifiedDiff...');
                yield generateUnifiedDiff();
                console.log('generateUnifiedDiff completed');
            }
            else {
                console.log('Executing generateSplitDiff...');
                yield generateSplitDiff();
                console.log('generateSplitDiff completed');
            }
        }
        catch (error) {
            console.error('Error in font loading or diff generation:', error);
            console.error('Error stack:', error === null || error === void 0 ? void 0 : error.stack);
            figma.notify('Error: ' + ((error === null || error === void 0 ? void 0 : error.message) || String(error)));
        }
    }
    else {
        console.log('Unknown or invalid message type:', msg.type);
        figma.notify('Unknown message type: ' + msg.type);
    }
});
console.log('Message handler set up complete');
function generateUnifiedDiff() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('generateUnifiedDiff started');
        const fontFamily = "Roboto Mono";
        try {
            // Retrieve available paint styles
            const paintStyles = figma.getLocalPaintStyles();
            // Helper to find a paint style by name
            function findColorByName(name) {
                const style = paintStyles.find(s => s.name === name);
                if (style && style.paints.length > 0 && style.paints[0].type === 'SOLID') {
                    const paint = style.paints[0];
                    return paint.color;
                }
                return undefined;
            }
            // Colors for the diff, using existing styles if available
            const colors = {
                background: findColorByName('Diff Background') || { r: 0.05, g: 0.066, b: 0.09 },
                header: findColorByName('Diff Header') || { r: 0.086, g: 0.105, b: 0.133 },
                lineNumber: findColorByName('Line Number') || { r: 0.431, g: 0.463, b: 0.506 },
                normalText: findColorByName('Normal Text') || { r: 0.902, g: 0.929, b: 0.953 },
                addedBg: findColorByName('Added Line Background') || { r: 0.122, g: 0.239, b: 0.122 },
                addedText: findColorByName('Added Text') || { r: 0.494, g: 0.906, b: 0.529 },
                removedBg: findColorByName('Removed Line Background') || { r: 0.239, g: 0.122, b: 0.122 },
                removedText: findColorByName('Removed Text') || { r: 1, g: 0.482, b: 0.447 },
                gutterBg: findColorByName('Gutter Background') || { r: 0.004, g: 0.016, b: 0.047 },
                // Syntax highlighting colors
                keyword: findColorByName('keyword') || { r: 1, g: 0.482, b: 0.447 },
                string: findColorByName('string') || { r: 0.647, g: 0.839, b: 1 },
                comment: findColorByName('comment') || { r: 0.545, g: 0.58, b: 0.619 },
                function: findColorByName('function') || { r: 0.824, g: 0.659, b: 1 },
                operator: findColorByName('operator') || { r: 1, g: 0.482, b: 0.447 },
                type: findColorByName('type') || { r: 0.475, g: 0.753, b: 1 },
                property: findColorByName('property') || { r: 0.494, g: 0.906, b: 0.529 },
                number: findColorByName('number') || { r: 0.475, g: 0.753, b: 1 }
            };
            // Create main frame
            console.log('Creating main frame...');
            const frame = figma.createFrame();
            console.log('Frame created:', frame);
            frame.name = 'Code Diff';
            frame.resize(900, 1200);
            frame.fills = [{ type: 'SOLID', color: colors.background }];
            frame.cornerRadius = 8;
            frame.clipsContent = true;
            console.log('Frame configured');
            // Center the frame in the viewport
            const viewportCenter = figma.viewport.center;
            frame.x = viewportCenter.x - 450; // Half of frame width
            frame.y = viewportCenter.y - 600; // Half of frame height
            // Create header
            const header = figma.createFrame();
            header.name = 'Header';
            header.resize(900, 60);
            header.fills = [{ type: 'SOLID', color: colors.header }];
            header.layoutMode = 'HORIZONTAL';
            header.primaryAxisAlignItems = 'CENTER';
            header.paddingLeft = 20;
            header.paddingRight = 20;
            header.itemSpacing = 10;
            frame.appendChild(header);
            // File name in header
            const fileName = figma.createText();
            fileName.characters = diffData.fileName;
            fileName.fontSize = 14;
            fileName.fills = [{ type: 'SOLID', color: colors.normalText }];
            fileName.fontName = { family: fontFamily, style: "Regular" };
            header.appendChild(fileName);
            // Stats in header
            const stats = figma.createText();
            stats.characters = `+${diffData.additions} -${diffData.deletions}`;
            stats.fontSize = 12;
            stats.fills = [{ type: 'SOLID', color: colors.lineNumber }];
            stats.fontName = { family: fontFamily, style: "Regular" };
            header.appendChild(stats);
            // Create content area
            const content = figma.createFrame();
            content.name = 'Content';
            content.y = 60;
            content.resize(900, 1140);
            content.layoutMode = 'VERTICAL';
            content.fills = [{ type: 'SOLID', color: colors.background }];
            frame.appendChild(content);
            // Generate diff lines
            diffData.lines.forEach((line, index) => {
                const lineFrame = figma.createFrame();
                lineFrame.name = `Line ${index + 1}`;
                lineFrame.resize(900, 20);
                lineFrame.layoutMode = 'HORIZONTAL';
                lineFrame.layoutAlign = 'STRETCH';
                lineFrame.primaryAxisAlignItems = 'CENTER';
                // Set background color based on line type
                if (line.type === 'added') {
                    lineFrame.fills = [{ type: 'SOLID', color: colors.addedBg }];
                }
                else if (line.type === 'removed') {
                    lineFrame.fills = [{ type: 'SOLID', color: colors.removedBg }];
                }
                else {
                    lineFrame.fills = [];
                }
                // Create gutter (line numbers and +/- symbols)
                const gutter = figma.createFrame();
                gutter.name = 'Gutter';
                gutter.resize(100, 20);
                gutter.layoutMode = 'HORIZONTAL';
                gutter.fills = [{ type: 'SOLID', color: colors.gutterBg, opacity: 0.5 }];
                lineFrame.appendChild(gutter);
                // Old line number
                const oldLineNum = figma.createText();
                oldLineNum.resize(40, 20);
                oldLineNum.characters = line.lineOld ? line.lineOld.toString() : '';
                oldLineNum.fontSize = 12;
                oldLineNum.fills = [{ type: 'SOLID', color: colors.lineNumber }];
                oldLineNum.fontName = { family: fontFamily, style: "Regular" };
                oldLineNum.textAlignHorizontal = 'RIGHT';
                oldLineNum.x = 5;
                gutter.appendChild(oldLineNum);
                // New line number
                const newLineNum = figma.createText();
                newLineNum.resize(40, 20);
                newLineNum.characters = line.lineNew ? line.lineNew.toString() : '';
                newLineNum.fontSize = 12;
                newLineNum.fills = [{ type: 'SOLID', color: colors.lineNumber }];
                newLineNum.fontName = { family: fontFamily, style: "Regular" };
                newLineNum.textAlignHorizontal = 'RIGHT';
                newLineNum.x = 50;
                gutter.appendChild(newLineNum);
                // +/- symbol
                const symbol = figma.createText();
                symbol.resize(20, 20);
                if (line.type === 'added') {
                    symbol.characters = '+';
                    symbol.fills = [{ type: 'SOLID', color: colors.addedText }];
                }
                else if (line.type === 'removed') {
                    symbol.characters = '-';
                    symbol.fills = [{ type: 'SOLID', color: colors.removedText }];
                }
                else {
                    symbol.characters = ' ';
                    symbol.fills = [{ type: 'SOLID', color: colors.normalText }];
                }
                symbol.fontSize = 12;
                symbol.fontName = { family: fontFamily, style: "Regular" };
                symbol.textAlignHorizontal = 'CENTER';
                symbol.x = 95;
                gutter.appendChild(symbol);
                // Code content with syntax highlighting
                const codeContainer = figma.createFrame();
                codeContainer.name = 'Code';
                codeContainer.layoutMode = 'HORIZONTAL';
                codeContainer.layoutAlign = 'STRETCH';
                codeContainer.layoutGrow = 1;
                codeContainer.fills = [];
                // Add indentation
                const indentText = figma.createText();
                indentText.characters = '  ';
                indentText.fontSize = 12;
                indentText.fontName = { family: fontFamily, style: "Regular" };
                indentText.fills = [{ type: 'SOLID', color: colors.normalText }];
                codeContainer.appendChild(indentText);
                // Apply syntax highlighting
                const tokens = tokenizeLine(line.content);
                tokens.forEach(token => {
                    const tokenText = figma.createText();
                    tokenText.characters = token.value;
                    tokenText.fontSize = 12;
                    tokenText.fontName = { family: fontFamily, style: "Regular" };
                    // Always use syntax colors regardless of line type
                    const tokenColor = getTokenColor(token.type, colors);
                    tokenText.fills = [{ type: 'SOLID', color: tokenColor }];
                    codeContainer.appendChild(tokenText);
                });
                lineFrame.appendChild(codeContainer);
                content.appendChild(lineFrame);
            });
            // Center the frame in viewport
            figma.viewport.scrollAndZoomIntoView([frame]);
            // Select the created frame
            figma.currentPage.selection = [frame];
            figma.notify('Unified diff generated successfully! 🎉');
            console.log('Unified diff created successfully');
        }
        catch (error) {
            console.error('Error in generateUnifiedDiff:', error);
            figma.notify('Error generating unified diff: ' + ((error === null || error === void 0 ? void 0 : error.message) || String(error)));
            throw error;
        }
    });
}
function generateSplitDiff() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('generateSplitDiff started');
        const fontFamily = "Roboto Mono";
        try {
            // Retrieve available paint styles
            const paintStyles = figma.getLocalPaintStyles();
            // Helper to find a paint style by name
            function findColorByName(name) {
                const style = paintStyles.find(s => s.name === name);
                if (style && style.paints.length > 0 && style.paints[0].type === 'SOLID') {
                    const paint = style.paints[0];
                    return paint.color;
                }
                return undefined;
            }
            // Colors for the diff, using existing styles if available - matching GitHub's style
            const colors = {
                background: findColorByName('Diff Background') || { r: 0.078, g: 0.082, b: 0.094 },
                header: findColorByName('Diff Header') || { r: 0.094, g: 0.098, b: 0.114 },
                lineNumber: findColorByName('Line Number') || { r: 0.431, g: 0.463, b: 0.506 },
                normalText: findColorByName('Normal Text') || { r: 0.902, g: 0.929, b: 0.953 },
                addedBg: findColorByName('Added Line Background') || { r: 0.094, g: 0.184, b: 0.125 },
                addedText: findColorByName('Added Text') || { r: 0.537, g: 0.894, b: 0.627 },
                removedBg: findColorByName('Removed Line Background') || { r: 0.196, g: 0.102, b: 0.094 },
                removedText: findColorByName('Removed Text') || { r: 1, g: 0.482, b: 0.447 },
                gutterBg: findColorByName('Gutter Background') || { r: 0.051, g: 0.055, b: 0.067 },
                divider: { r: 0.176, g: 0.188, b: 0.208 },
                collapseHeaderBg: { r: 0.169, g: 0.196, b: 0.235 },
                // Syntax highlighting colors
                keyword: findColorByName('keyword') || { r: 1, g: 0.482, b: 0.447 },
                string: findColorByName('string') || { r: 0.647, g: 0.839, b: 1 },
                comment: findColorByName('comment') || { r: 0.545, g: 0.58, b: 0.619 },
                function: findColorByName('function') || { r: 0.824, g: 0.659, b: 1 },
                operator: findColorByName('operator') || { r: 1, g: 0.482, b: 0.447 },
                type: findColorByName('type') || { r: 0.475, g: 0.753, b: 1 },
                property: findColorByName('property') || { r: 0.494, g: 0.906, b: 0.529 },
                number: findColorByName('number') || { r: 0.475, g: 0.753, b: 1 }
            };
            // Create main frame
            const frame = figma.createFrame();
            frame.name = 'Split Code Diff';
            frame.resize(1400, 1200);
            frame.fills = [{ type: 'SOLID', color: colors.background }];
            frame.cornerRadius = 8;
            frame.clipsContent = true;
            // Center the frame in the viewport
            const viewportCenter = figma.viewport.center;
            frame.x = viewportCenter.x - 700; // Half of frame width
            frame.y = viewportCenter.y - 600; // Half of frame height
            // Create header section with tabs
            const headerSection = figma.createFrame();
            headerSection.name = 'Header Section';
            headerSection.resize(1400, 60);
            headerSection.fills = [{ type: 'SOLID', color: colors.header }];
            headerSection.layoutMode = 'VERTICAL';
            frame.appendChild(headerSection);
            // Top bar with file tabs
            const topBar = figma.createFrame();
            topBar.name = 'Top Bar';
            topBar.resize(1400, 30);
            topBar.fills = [];
            topBar.layoutMode = 'HORIZONTAL';
            topBar.primaryAxisAlignItems = 'CENTER';
            topBar.paddingLeft = 12;
            topBar.paddingRight = 12;
            topBar.itemSpacing = 0;
            headerSection.appendChild(topBar);
            // File tab
            const fileTab = figma.createFrame();
            fileTab.name = 'File Tab';
            fileTab.resize(280, 28);
            fileTab.fills = [{ type: 'SOLID', color: colors.background }];
            fileTab.cornerRadius = 6;
            fileTab.layoutMode = 'HORIZONTAL';
            fileTab.primaryAxisAlignItems = 'CENTER';
            fileTab.paddingLeft = 12;
            fileTab.paddingRight = 8;
            fileTab.itemSpacing = 8;
            topBar.appendChild(fileTab);
            // Collapse arrow
            const collapseArrow = figma.createText();
            collapseArrow.characters = '⌄';
            collapseArrow.fontSize = 12;
            collapseArrow.fills = [{ type: 'SOLID', color: colors.lineNumber }];
            collapseArrow.fontName = { family: fontFamily, style: "Regular" };
            fileTab.appendChild(collapseArrow);
            // File name
            const fileNameText = figma.createText();
            fileNameText.characters = diffData.fileName;
            fileNameText.fontSize = 12;
            fileNameText.fills = [{ type: 'SOLID', color: colors.normalText }];
            fileNameText.fontName = { family: fontFamily, style: "Regular" };
            fileTab.appendChild(fileNameText);
            // Spacer
            const spacer = figma.createFrame();
            spacer.name = 'Spacer';
            spacer.layoutGrow = 1;
            spacer.fills = [];
            topBar.appendChild(spacer);
            // Stats badge
            const statsBadge = figma.createFrame();
            statsBadge.name = 'Stats';
            statsBadge.resize(60, 20);
            statsBadge.fills = [];
            statsBadge.layoutMode = 'HORIZONTAL';
            statsBadge.primaryAxisAlignItems = 'CENTER';
            statsBadge.itemSpacing = 4;
            topBar.appendChild(statsBadge);
            const statsText = figma.createText();
            statsText.characters = `+${diffData.additions} -${diffData.deletions}`;
            statsText.fontSize = 11;
            statsText.fills = [{ type: 'SOLID', color: colors.lineNumber }];
            statsText.fontName = { family: fontFamily, style: "Regular" };
            statsBadge.appendChild(statsText);
            // Bottom divider line
            const dividerLine = figma.createFrame();
            dividerLine.name = 'Divider';
            dividerLine.resize(1400, 1);
            dividerLine.fills = [{ type: 'SOLID', color: colors.divider }];
            headerSection.appendChild(dividerLine);
            // Create content area with two panels
            const content = figma.createFrame();
            content.name = 'Content';
            content.y = 60;
            content.resize(1400, 1140);
            content.layoutMode = 'HORIZONTAL';
            content.fills = [{ type: 'SOLID', color: colors.background }];
            content.itemSpacing = 2;
            frame.appendChild(content);
            // Left panel (old code)
            const leftPanel = figma.createFrame();
            leftPanel.name = 'Old Code';
            leftPanel.resize(699, 1140);
            leftPanel.layoutMode = 'VERTICAL';
            leftPanel.fills = [{ type: 'SOLID', color: colors.background }];
            content.appendChild(leftPanel);
            // Divider
            const divider = figma.createFrame();
            divider.name = 'Divider';
            divider.resize(2, 1140);
            divider.fills = [{ type: 'SOLID', color: colors.divider }];
            content.appendChild(divider);
            // Right panel (new code)
            const rightPanel = figma.createFrame();
            rightPanel.name = 'New Code';
            rightPanel.resize(699, 1140);
            rightPanel.layoutMode = 'VERTICAL';
            rightPanel.fills = [{ type: 'SOLID', color: colors.background }];
            content.appendChild(rightPanel);
            // Add collapse section headers to both panels
            const leftCollapseHeader = figma.createFrame();
            leftCollapseHeader.name = 'Left Collapse Header';
            leftCollapseHeader.resize(699, 24);
            leftCollapseHeader.fills = [{ type: 'SOLID', color: colors.collapseHeaderBg }];
            leftCollapseHeader.layoutMode = 'HORIZONTAL';
            leftCollapseHeader.primaryAxisAlignItems = 'CENTER';
            leftCollapseHeader.paddingLeft = 12;
            leftPanel.appendChild(leftCollapseHeader);
            const leftCollapseText = figma.createText();
            leftCollapseText.characters = '@@ -18,17 +18,17 @@ import {';
            leftCollapseText.fontSize = 11;
            leftCollapseText.fills = [{ type: 'SOLID', color: colors.lineNumber }];
            leftCollapseText.fontName = { family: fontFamily, style: "Regular" };
            leftCollapseHeader.appendChild(leftCollapseText);
            const rightCollapseHeader = figma.createFrame();
            rightCollapseHeader.name = 'Right Collapse Header';
            rightCollapseHeader.resize(699, 24);
            rightCollapseHeader.fills = [{ type: 'SOLID', color: colors.collapseHeaderBg }];
            rightCollapseHeader.layoutMode = 'HORIZONTAL';
            rightCollapseHeader.primaryAxisAlignItems = 'CENTER';
            rightCollapseHeader.paddingLeft = 12;
            rightPanel.appendChild(rightCollapseHeader);
            const rightCollapseText = figma.createText();
            rightCollapseText.characters = '@@ -18,17 +18,17 @@ import {';
            rightCollapseText.fontSize = 11;
            rightCollapseText.fills = [{ type: 'SOLID', color: colors.lineNumber }];
            rightCollapseText.fontName = { family: fontFamily, style: "Regular" };
            rightCollapseHeader.appendChild(rightCollapseText);
            // Process lines for split view
            let leftLineNum = 18; // Start from line 18 to match screenshot
            let rightLineNum = 18;
            diffData.lines.forEach((line, index) => {
                // Left side (old code)
                const leftLineFrame = figma.createFrame();
                leftLineFrame.name = `Left Line ${index + 1}`;
                leftLineFrame.resize(699, 20);
                leftLineFrame.layoutMode = 'HORIZONTAL';
                leftLineFrame.layoutAlign = 'STRETCH';
                leftLineFrame.primaryAxisAlignItems = 'CENTER';
                // Right side (new code)
                const rightLineFrame = figma.createFrame();
                rightLineFrame.name = `Right Line ${index + 1}`;
                rightLineFrame.resize(699, 20);
                rightLineFrame.layoutMode = 'HORIZONTAL';
                rightLineFrame.layoutAlign = 'STRETCH';
                rightLineFrame.primaryAxisAlignItems = 'CENTER';
                if (line.type === 'removed') {
                    // Show on left side only
                    leftLineFrame.fills = [{ type: 'SOLID', color: colors.removedBg }];
                    rightLineFrame.fills = [];
                    // Left gutter
                    const leftGutter = createGutter(leftLineNum.toString(), '-', colors, fontFamily);
                    leftLineFrame.appendChild(leftGutter);
                    // Left code
                    const leftCode = createCodeContent(line.content, 'removed', colors, fontFamily);
                    leftLineFrame.appendChild(leftCode);
                    // Right side empty gutter
                    const rightGutter = createGutter('', '', colors, fontFamily);
                    rightLineFrame.appendChild(rightGutter);
                    leftLineNum++;
                }
                else if (line.type === 'added') {
                    // Show on right side only
                    leftLineFrame.fills = [];
                    rightLineFrame.fills = [{ type: 'SOLID', color: colors.addedBg }];
                    // Left side empty gutter
                    const leftGutter = createGutter('', '', colors, fontFamily);
                    leftLineFrame.appendChild(leftGutter);
                    // Right gutter
                    const rightGutter = createGutter(rightLineNum.toString(), '+', colors, fontFamily);
                    rightLineFrame.appendChild(rightGutter);
                    // Right code
                    const rightCode = createCodeContent(line.content, 'added', colors, fontFamily);
                    rightLineFrame.appendChild(rightCode);
                    rightLineNum++;
                }
                else {
                    // Normal line - show on both sides
                    leftLineFrame.fills = [];
                    rightLineFrame.fills = [];
                    // Left side
                    const leftGutter = createGutter(leftLineNum.toString(), ' ', colors, fontFamily);
                    leftLineFrame.appendChild(leftGutter);
                    const leftCode = createCodeContent(line.content, 'normal', colors, fontFamily);
                    leftLineFrame.appendChild(leftCode);
                    // Right side
                    const rightGutter = createGutter(rightLineNum.toString(), ' ', colors, fontFamily);
                    rightLineFrame.appendChild(rightGutter);
                    const rightCode = createCodeContent(line.content, 'normal', colors, fontFamily);
                    rightLineFrame.appendChild(rightCode);
                    leftLineNum++;
                    rightLineNum++;
                }
                leftPanel.appendChild(leftLineFrame);
                rightPanel.appendChild(rightLineFrame);
            });
            // Helper function to create gutter
            function createGutter(lineNum, symbol, colors, fontFamily) {
                const gutter = figma.createFrame();
                gutter.name = 'Gutter';
                gutter.resize(50, 20);
                gutter.layoutMode = 'HORIZONTAL';
                gutter.fills = [{ type: 'SOLID', color: colors.gutterBg }];
                gutter.primaryAxisAlignItems = 'CENTER';
                gutter.counterAxisAlignItems = 'CENTER';
                gutter.paddingLeft = 8;
                gutter.paddingRight = 4;
                // Line number
                const lineNumText = figma.createText();
                lineNumText.characters = lineNum;
                lineNumText.fontSize = 11;
                lineNumText.fills = [{ type: 'SOLID', color: colors.lineNumber }];
                lineNumText.fontName = { family: fontFamily, style: "Regular" };
                lineNumText.textAlignHorizontal = 'RIGHT';
                gutter.appendChild(lineNumText);
                // Symbol (only show for added/removed lines)
                if (symbol === '+' || symbol === '-') {
                    const symbolText = figma.createText();
                    let symbolColor = colors.normalText;
                    if (symbol === '+') {
                        symbolColor = colors.addedText;
                    }
                    else if (symbol === '-') {
                        symbolColor = colors.removedText;
                    }
                    symbolText.characters = symbol;
                    symbolText.fills = [{ type: 'SOLID', color: symbolColor }];
                    symbolText.fontSize = 11;
                    symbolText.fontName = { family: fontFamily, style: "Regular" };
                    gutter.appendChild(symbolText);
                }
                return gutter;
            }
            // Helper function to create code content
            function createCodeContent(content, lineType, colors, fontFamily) {
                const codeContainer = figma.createFrame();
                codeContainer.name = 'Code';
                codeContainer.layoutMode = 'HORIZONTAL';
                codeContainer.layoutAlign = 'STRETCH';
                codeContainer.layoutGrow = 1;
                codeContainer.primaryAxisSizingMode = 'AUTO';
                codeContainer.counterAxisSizingMode = 'AUTO';
                codeContainer.fills = [];
                // Add indentation
                const indentText = figma.createText();
                indentText.characters = '  ';
                indentText.fontSize = 12;
                indentText.fontName = { family: fontFamily, style: "Regular" };
                indentText.fills = [{ type: 'SOLID', color: colors.normalText }];
                indentText.layoutGrow = 0;
                codeContainer.appendChild(indentText);
                // Apply syntax highlighting
                const tokens = tokenizeLine(content);
                tokens.forEach(token => {
                    const tokenText = figma.createText();
                    tokenText.characters = token.value;
                    tokenText.fontSize = 12;
                    tokenText.fontName = { family: fontFamily, style: "Regular" };
                    // Always use syntax colors regardless of line type
                    const tokenColor = getTokenColor(token.type, colors);
                    tokenText.fills = [{ type: 'SOLID', color: tokenColor }];
                    tokenText.layoutGrow = 0;
                    codeContainer.appendChild(tokenText);
                });
                return codeContainer;
            }
            // Center the frame in viewport
            figma.viewport.scrollAndZoomIntoView([frame]);
            // Select the created frame
            figma.currentPage.selection = [frame];
            figma.notify('Split diff generated successfully! 🎉');
            console.log('Split diff created successfully');
        }
        catch (error) {
            console.error('Error in generateSplitDiff:', error);
            figma.notify('Error generating split diff: ' + ((error === null || error === void 0 ? void 0 : error.message) || String(error)));
            throw error;
        }
    });
}
// Simple tokenizer for TypeScript/JavaScript
function tokenizeLine(line) {
    const tokens = [];
    const keywords = ['import', 'export', 'const', 'let', 'var', 'function', 'class',
        'interface', 'extends', 'from', 'return', 'if', 'else', 'for',
        'while', 'do', 'switch', 'case', 'break', 'continue', 'typeof'];
    const types = ['React', 'FC', 'ButtonProps', 'ExtendedButtonProps', 'string',
        'number', 'boolean', 'void', 'any', 'unknown'];
    // Regular expressions for different token types
    const patterns = [
        { regex: /^\/\/.*$/, type: 'comment' },
        { regex: /^['"`]([^'"`]*)['"`]/, type: 'string' },
        { regex: /^\b\d+\b/, type: 'number' },
        { regex: /^[{}()[\]<>:;,.?]/, type: 'punctuation' },
        { regex: /^[=+\-*/%!&|]/, type: 'operator' },
        { regex: /^\b[a-zA-Z_$][a-zA-Z0-9_$]*\b/, type: 'text' },
        { regex: /^\s+/, type: 'text' },
        { regex: /^./, type: 'text' }
    ];
    let remaining = line;
    while (remaining.length > 0) {
        let matched = false;
        for (const pattern of patterns) {
            const match = remaining.match(pattern.regex);
            if (match) {
                let tokenType = pattern.type;
                const tokenValue = match[0];
                // Check if it's a keyword or type
                if (tokenType === 'text' && /^\b[a-zA-Z_$][a-zA-Z0-9_$]*\b/.test(tokenValue)) {
                    if (keywords.includes(tokenValue)) {
                        tokenType = 'keyword';
                    }
                    else if (types.includes(tokenValue)) {
                        tokenType = 'type';
                    }
                    else if (tokenValue === 'children' || tokenValue === 'onClick' ||
                        tokenValue === 'variant' || tokenValue === 'size' ||
                        tokenValue === 'className' || tokenValue === 'displayName') {
                        tokenType = 'property';
                    }
                    else if (tokenValue === 'Button') {
                        tokenType = 'function';
                    }
                }
                tokens.push({ type: tokenType, value: tokenValue });
                remaining = remaining.substring(match[0].length);
                matched = true;
                break;
            }
        }
        if (!matched) {
            // This shouldn't happen with our patterns, but just in case
            tokens.push({ type: 'text', value: remaining[0] });
            remaining = remaining.substring(1);
        }
    }
    return tokens;
}
// Get color for a token type
function getTokenColor(type, colors) {
    switch (type) {
        case 'keyword': return colors.keyword;
        case 'string': return colors.string;
        case 'comment': return colors.comment;
        case 'function': return colors.function;
        case 'variable': return colors.variable;
        case 'operator': return colors.operator;
        case 'type': return colors.type;
        case 'property': return colors.property;
        case 'number': return colors.number;
        case 'punctuation': return colors.normalText;
        default: return colors.normalText;
    }
}
