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
    additions: 86,
    deletions: 42,
    lines: [
        { type: "normal", lineOld: 1, lineNew: 1, content: "import React from 'react';" },
        { type: "removed", lineOld: 2, lineNew: null, content: "import { ButtonProps } from './types';" },
        { type: "removed", lineOld: 3, lineNew: null, content: "import './Button.css';" },
        { type: "added", lineOld: null, lineNew: 2, content: "import { ButtonProps, ButtonVariant } from './types';" },
        { type: "added", lineOld: null, lineNew: 3, content: "import { useTheme } from '../hooks/useTheme';" },
        { type: "added", lineOld: null, lineNew: 4, content: "import { useTranslation } from 'react-i18next';" },
        { type: "added", lineOld: null, lineNew: 5, content: "import { motion, AnimatePresence } from 'framer-motion';" },
        { type: "added", lineOld: null, lineNew: 6, content: "import { cn } from '../utils/classnames';" },
        { type: "normal", lineOld: 4, lineNew: 7, content: "" },
        { type: "removed", lineOld: 5, lineNew: null, content: "// Simple button component" },
        { type: "removed", lineOld: 6, lineNew: null, content: "const Button = ({ children, onClick, disabled = false }) => {" },
        { type: "removed", lineOld: 7, lineNew: null, content: "  const handleClick = (e) => {" },
        { type: "removed", lineOld: 8, lineNew: null, content: "    if (!disabled) {" },
        { type: "removed", lineOld: 9, lineNew: null, content: "      onClick(e);" },
        { type: "removed", lineOld: 10, lineNew: null, content: "    }" },
        { type: "removed", lineOld: 11, lineNew: null, content: "  };" },
        { type: "added", lineOld: null, lineNew: 8, content: "interface ExtendedButtonProps extends ButtonProps {" },
        { type: "added", lineOld: null, lineNew: 9, content: "  variant?: ButtonVariant;" },
        { type: "added", lineOld: null, lineNew: 10, content: "  size?: 'small' | 'medium' | 'large' | 'xlarge';" },
        { type: "added", lineOld: null, lineNew: 11, content: "  disabled?: boolean;" },
        { type: "added", lineOld: null, lineNew: 12, content: "  loading?: boolean;" },
        { type: "added", lineOld: null, lineNew: 13, content: "  icon?: React.ReactNode;" },
        { type: "added", lineOld: null, lineNew: 14, content: "  iconPosition?: 'left' | 'right';" },
        { type: "added", lineOld: null, lineNew: 15, content: "  fullWidth?: boolean;" },
        { type: "added", lineOld: null, lineNew: 16, content: "  tooltip?: string;" },
        { type: "added", lineOld: null, lineNew: 17, content: "  ariaLabel?: string;" },
        { type: "added", lineOld: null, lineNew: 18, content: "  className?: string;" },
        { type: "added", lineOld: null, lineNew: 19, content: "  testId?: string;" },
        { type: "added", lineOld: null, lineNew: 20, content: "}" },
        { type: "normal", lineOld: 12, lineNew: 21, content: "" },
        { type: "added", lineOld: null, lineNew: 22, content: "// Animation variants for button interactions" },
        { type: "added", lineOld: null, lineNew: 23, content: "const buttonVariants = {" },
        { type: "added", lineOld: null, lineNew: 24, content: "  hover: { scale: 1.02, transition: { duration: 0.2 } }," },
        { type: "added", lineOld: null, lineNew: 25, content: "  tap: { scale: 0.98 }," },
        { type: "added", lineOld: null, lineNew: 26, content: "  disabled: { opacity: 0.6, cursor: 'not-allowed' }" },
        { type: "added", lineOld: null, lineNew: 27, content: "};" },
        { type: "normal", lineOld: 13, lineNew: 28, content: "" },
        { type: "removed", lineOld: 14, lineNew: null, content: "  return (" },
        { type: "removed", lineOld: 15, lineNew: null, content: "    <button" },
        { type: "removed", lineOld: 16, lineNew: null, content: "      className=\"btn\"" },
        { type: "removed", lineOld: 17, lineNew: null, content: "      onClick={handleClick}" },
        { type: "removed", lineOld: 18, lineNew: null, content: "      disabled={disabled}" },
        { type: "removed", lineOld: 19, lineNew: null, content: "    >" },
        { type: "removed", lineOld: 20, lineNew: null, content: "      {children}" },
        { type: "removed", lineOld: 21, lineNew: null, content: "    </button>" },
        { type: "removed", lineOld: 22, lineNew: null, content: "  );" },
        { type: "removed", lineOld: 23, lineNew: null, content: "};" },
        { type: "added", lineOld: null, lineNew: 29, content: "export const Button: React.FC<ExtendedButtonProps> = ({" },
        { type: "added", lineOld: null, lineNew: 30, content: "  children," },
        { type: "added", lineOld: null, lineNew: 31, content: "  onClick," },
        { type: "added", lineOld: null, lineNew: 32, content: "  variant = 'primary'," },
        { type: "added", lineOld: null, lineNew: 33, content: "  size = 'medium'," },
        { type: "added", lineOld: null, lineNew: 34, content: "  disabled = false," },
        { type: "added", lineOld: null, lineNew: 35, content: "  loading = false," },
        { type: "added", lineOld: null, lineNew: 36, content: "  icon," },
        { type: "added", lineOld: null, lineNew: 37, content: "  iconPosition = 'left'," },
        { type: "added", lineOld: null, lineNew: 38, content: "  fullWidth = false," },
        { type: "added", lineOld: null, lineNew: 39, content: "  tooltip," },
        { type: "added", lineOld: null, lineNew: 40, content: "  ariaLabel," },
        { type: "added", lineOld: null, lineNew: 41, content: "  className," },
        { type: "added", lineOld: null, lineNew: 42, content: "  testId," },
        { type: "added", lineOld: null, lineNew: 43, content: "  ...rest" },
        { type: "added", lineOld: null, lineNew: 44, content: "}) => {" },
        { type: "added", lineOld: null, lineNew: 45, content: "  const theme = useTheme();" },
        { type: "added", lineOld: null, lineNew: 46, content: "  const { t } = useTranslation();" },
        { type: "normal", lineOld: 24, lineNew: 47, content: "" },
        { type: "removed", lineOld: 25, lineNew: null, content: "  const [isHovered, setIsHovered] = useState(false);" },
        { type: "added", lineOld: null, lineNew: 48, content: "  const [isPressed, setIsPressed] = React.useState(false);" },
        { type: "added", lineOld: null, lineNew: 49, content: "  const [showTooltip, setShowTooltip] = React.useState(false);" },
        { type: "normal", lineOld: 26, lineNew: 50, content: "" },
        { type: "added", lineOld: null, lineNew: 51, content: "  // Handle button click with analytics" },
        { type: "added", lineOld: null, lineNew: 52, content: "  const handleClick = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {" },
        { type: "removed", lineOld: 27, lineNew: null, content: "  const handleClick = (e) => {" },
        { type: "removed", lineOld: 28, lineNew: null, content: "    if (disabled) return;" },
        { type: "added", lineOld: null, lineNew: 53, content: "    if (disabled || loading) {" },
        { type: "added", lineOld: null, lineNew: 54, content: "      e.preventDefault();" },
        { type: "added", lineOld: null, lineNew: 55, content: "      return;" },
        { type: "added", lineOld: null, lineNew: 56, content: "    }" },
        { type: "normal", lineOld: 29, lineNew: 57, content: "    " },
        { type: "removed", lineOld: 30, lineNew: null, content: "    onClick(e);" },
        { type: "added", lineOld: null, lineNew: 58, content: "    // Track analytics event" },
        { type: "added", lineOld: null, lineNew: 59, content: "    trackEvent('button_click', { variant, size });" },
        { type: "added", lineOld: null, lineNew: 60, content: "    onClick?.(e);" },
        { type: "removed", lineOld: 31, lineNew: null, content: "  };" },
        { type: "added", lineOld: null, lineNew: 61, content: "  }, [disabled, loading, onClick, variant, size]);" },
        { type: "normal", lineOld: 32, lineNew: 62, content: "" },
        { type: "removed", lineOld: 33, lineNew: null, content: "  const getClassName = () => {" },
        { type: "removed", lineOld: 34, lineNew: null, content: "    return `btn ${disabled ? 'disabled' : ''}`;" },
        { type: "removed", lineOld: 35, lineNew: null, content: "  };" },
        { type: "added", lineOld: null, lineNew: 63, content: "  // Generate dynamic button styles based on props" },
        { type: "added", lineOld: null, lineNew: 64, content: "  const getButtonStyles = React.useMemo(() => {" },
        { type: "added", lineOld: null, lineNew: 65, content: "    const baseStyles = cn(" },
        { type: "added", lineOld: null, lineNew: 66, content: "      'inline-flex items-center justify-center'," },
        { type: "added", lineOld: null, lineNew: 67, content: "      'font-medium rounded-lg transition-all duration-200'," },
        { type: "added", lineOld: null, lineNew: 68, content: "      'focus:outline-none focus:ring-2 focus:ring-offset-2'" },
        { type: "added", lineOld: null, lineNew: 69, content: "    );" },
        { type: "normal", lineOld: 36, lineNew: 70, content: "    " },
        { type: "added", lineOld: null, lineNew: 71, content: "    const sizeStyles = {" },
        { type: "added", lineOld: null, lineNew: 72, content: "      small: 'px-3 py-1.5 text-sm'," },
        { type: "added", lineOld: null, lineNew: 73, content: "      medium: 'px-4 py-2 text-base'," },
        { type: "added", lineOld: null, lineNew: 74, content: "      large: 'px-6 py-3 text-lg'," },
        { type: "added", lineOld: null, lineNew: 75, content: "      xlarge: 'px-8 py-4 text-xl'" },
        { type: "added", lineOld: null, lineNew: 76, content: "    };" },
        { type: "normal", lineOld: 37, lineNew: 77, content: "" },
        { type: "removed", lineOld: 38, lineNew: null, content: "    return classNames(baseStyles, sizeStyles, className);" },
        { type: "added", lineOld: null, lineNew: 78, content: "    return cn(" },
        { type: "added", lineOld: null, lineNew: 79, content: "      baseStyles," },
        { type: "added", lineOld: null, lineNew: 80, content: "      sizeStyles[size]," },
        { type: "added", lineOld: null, lineNew: 81, content: "      fullWidth && 'w-full'," },
        { type: "added", lineOld: null, lineNew: 82, content: "      (disabled || loading) && 'opacity-60 cursor-not-allowed'," },
        { type: "added", lineOld: null, lineNew: 83, content: "      className" },
        { type: "added", lineOld: null, lineNew: 84, content: "    );" },
        { type: "added", lineOld: null, lineNew: 85, content: "  }, [size, fullWidth, disabled, loading, className]);" },
        { type: "normal", lineOld: 39, lineNew: 86, content: "" },
        { type: "removed", lineOld: 40, lineNew: null, content: "  return (" },
        { type: "removed", lineOld: 41, lineNew: null, content: "    <button" },
        { type: "removed", lineOld: 42, lineNew: null, content: "      className={getClassName()}" },
        { type: "added", lineOld: null, lineNew: 87, content: "  return (" },
        { type: "added", lineOld: null, lineNew: 88, content: "    <AnimatePresence mode=\"wait\">" },
        { type: "added", lineOld: null, lineNew: 89, content: "      <motion.button" },
        { type: "added", lineOld: null, lineNew: 90, content: "        className={getButtonStyles}" },
        { type: "added", lineOld: null, lineNew: 91, content: "        onClick={handleClick}" },
        { type: "removed", lineOld: 43, lineNew: null, content: "      onClick={handleClick}" },
        { type: "removed", lineOld: 44, lineNew: null, content: "      disabled={disabled}" },
        { type: "added", lineOld: null, lineNew: 92, content: "        disabled={disabled || loading}" },
        { type: "added", lineOld: null, lineNew: 93, content: "        aria-label={ariaLabel}" },
        { type: "added", lineOld: null, lineNew: 94, content: "        data-testid={testId}" },
        { type: "added", lineOld: null, lineNew: 95, content: "        title={tooltip}" },
        { type: "added", lineOld: null, lineNew: 96, content: "        whileHover={!disabled && !loading ? buttonVariants.hover : undefined}" },
        { type: "added", lineOld: null, lineNew: 97, content: "        whileTap={!disabled && !loading ? buttonVariants.tap : undefined}" },
        { type: "added", lineOld: null, lineNew: 98, content: "        {...rest}" },
        { type: "removed", lineOld: 45, lineNew: null, content: "    >" },
        { type: "added", lineOld: null, lineNew: 99, content: "      >" },
        { type: "added", lineOld: null, lineNew: 100, content: "        {loading ? (" },
        { type: "added", lineOld: null, lineNew: 101, content: "          <LoadingSpinner size={size} />" },
        { type: "added", lineOld: null, lineNew: 102, content: "        ) : (" },
        { type: "added", lineOld: null, lineNew: 103, content: "          <>" },
        { type: "added", lineOld: null, lineNew: 104, content: "            {icon && iconPosition === 'left' && (" },
        { type: "added", lineOld: null, lineNew: 105, content: "              <span className=\"mr-2\">{icon}</span>" },
        { type: "added", lineOld: null, lineNew: 106, content: "            )}" },
        { type: "removed", lineOld: 46, lineNew: null, content: "      {children}" },
        { type: "added", lineOld: null, lineNew: 107, content: "            {children}" },
        { type: "added", lineOld: null, lineNew: 108, content: "            {icon && iconPosition === 'right' && (" },
        { type: "added", lineOld: null, lineNew: 109, content: "              <span className=\"ml-2\">{icon}</span>" },
        { type: "added", lineOld: null, lineNew: 110, content: "            )}" },
        { type: "added", lineOld: null, lineNew: 111, content: "          </>" },
        { type: "added", lineOld: null, lineNew: 112, content: "        )}" },
        { type: "removed", lineOld: 47, lineNew: null, content: "    </button>" },
        { type: "added", lineOld: null, lineNew: 113, content: "      </motion.button>" },
        { type: "added", lineOld: null, lineNew: 114, content: "    </AnimatePresence>" },
        { type: "normal", lineOld: 48, lineNew: 115, content: "  );" },
        { type: "normal", lineOld: 49, lineNew: 116, content: "};" },
        { type: "normal", lineOld: 50, lineNew: 117, content: "" },
        { type: "removed", lineOld: 51, lineNew: null, content: "export default Button;" },
        { type: "added", lineOld: null, lineNew: 118, content: "Button.displayName = 'Button';" },
        { type: "added", lineOld: null, lineNew: 119, content: "" },
        { type: "added", lineOld: null, lineNew: 120, content: "export { Button };" },
        { type: "added", lineOld: null, lineNew: 121, content: "export type { ExtendedButtonProps as ButtonProps };" }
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
                codeContainer.x = 110;
                codeContainer.resize(780, 20);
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
                divider: { r: 0.2, g: 0.22, b: 0.25 },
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
            // Create header
            const header = figma.createFrame();
            header.name = 'Header';
            header.resize(1400, 60);
            header.fills = [{ type: 'SOLID', color: colors.header }];
            header.layoutMode = 'HORIZONTAL';
            header.primaryAxisAlignItems = 'CENTER';
            header.paddingLeft = 20;
            header.paddingRight = 20;
            header.itemSpacing = 20;
            frame.appendChild(header);
            // Old file name in header
            const oldFileName = figma.createText();
            oldFileName.characters = diffData.oldFileName;
            oldFileName.fontSize = 14;
            oldFileName.fills = [{ type: 'SOLID', color: colors.removedText }];
            oldFileName.fontName = { family: fontFamily, style: "Regular" };
            header.appendChild(oldFileName);
            // Separator
            const separator = figma.createText();
            separator.characters = '→';
            separator.fontSize = 14;
            separator.fills = [{ type: 'SOLID', color: colors.lineNumber }];
            separator.fontName = { family: fontFamily, style: "Regular" };
            header.appendChild(separator);
            // New file name in header
            const newFileName = figma.createText();
            newFileName.characters = diffData.fileName;
            newFileName.fontSize = 14;
            newFileName.fills = [{ type: 'SOLID', color: colors.addedText }];
            newFileName.fontName = { family: fontFamily, style: "Regular" };
            header.appendChild(newFileName);
            // Stats in header
            const stats = figma.createText();
            stats.characters = `+${diffData.additions} -${diffData.deletions}`;
            stats.fontSize = 12;
            stats.fills = [{ type: 'SOLID', color: colors.lineNumber }];
            stats.fontName = { family: fontFamily, style: "Regular" };
            header.appendChild(stats);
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
            // Process lines for split view
            let leftLineNum = 1;
            let rightLineNum = 1;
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
                gutter.resize(60, 20);
                gutter.layoutMode = 'HORIZONTAL';
                gutter.fills = [{ type: 'SOLID', color: colors.gutterBg, opacity: 0.5 }];
                // Line number
                const lineNumText = figma.createText();
                lineNumText.resize(35, 20);
                lineNumText.characters = lineNum;
                lineNumText.fontSize = 12;
                lineNumText.fills = [{ type: 'SOLID', color: colors.lineNumber }];
                lineNumText.fontName = { family: fontFamily, style: "Regular" };
                lineNumText.textAlignHorizontal = 'RIGHT';
                lineNumText.x = 5;
                gutter.appendChild(lineNumText);
                // Symbol
                const symbolText = figma.createText();
                symbolText.resize(20, 20);
                let symbolColor = colors.normalText;
                if (symbol === '+') {
                    symbolColor = colors.addedText;
                }
                else if (symbol === '-') {
                    symbolColor = colors.removedText;
                }
                symbolText.characters = symbol;
                symbolText.fills = [{ type: 'SOLID', color: symbolColor }];
                symbolText.fontSize = 12;
                symbolText.fontName = { family: fontFamily, style: "Regular" };
                symbolText.textAlignHorizontal = 'CENTER';
                symbolText.x = 40;
                gutter.appendChild(symbolText);
                return gutter;
            }
            // Helper function to create code content
            function createCodeContent(content, lineType, colors, fontFamily) {
                const codeContainer = figma.createFrame();
                codeContainer.name = 'Code';
                codeContainer.layoutMode = 'HORIZONTAL';
                codeContainer.x = 65;
                codeContainer.resize(629, 20);
                codeContainer.fills = [];
                // Add indentation
                const indentText = figma.createText();
                indentText.characters = '  ';
                indentText.fontSize = 12;
                indentText.fontName = { family: fontFamily, style: "Regular" };
                indentText.fills = [{ type: 'SOLID', color: colors.normalText }];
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
