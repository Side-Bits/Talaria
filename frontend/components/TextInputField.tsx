import { Colors } from "@/constants/Colors";
import { ThemedText } from "@/components/ThemedText";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Ionicons } from "@expo/vector-icons";
import {
  forwardRef,
  useState,
  type ComponentType,
  type ReactElement,
} from "react";
import {
  StyleProp,
  TextStyle,
  StyleSheet,
  View,
  Text,
  ViewStyle,
  type TextInputProps,
  TextInput,
  Pressable,
  Platform,
} from "react-native";

export type FormInputType = "text" | "email" | "password";
export type FormInputLabelMode = "static" | "floating" | "placeholder";
export type FormInputIconName = React.ComponentProps<typeof Ionicons>["name"];
export type FormInputIconProps = { color: string; size: number };
export type FormInputIcon = FormInputIconName | ReactElement | ComponentType<FormInputIconProps>;

export type FormInputAction = {
  icon: FormInputIcon;
  onPress: () => void;
  disabled?: boolean;
  color: string;
};

function renderIcon(icon: FormInputIcon, color: string) {
  if (typeof icon === "string") {
    return <Ionicons name={icon} size={15} color={color} />;
  }

  if (typeof icon === "function") {
    const Icon = icon;
    return <Icon color={color} size={15} />;
  }

  return icon;
}

function ActionButton({ icon, onPress, disabled, color }: FormInputAction) {
  const preserveWebFocus = Platform.select({
    web: {
      onMouseDown: (event: { preventDefault: () => void }) =>
        event.preventDefault(),
    },
  });

  return (
    <Pressable
      {...preserveWebFocus}
      disabled={disabled}
      hitSlop={4}
      onPress={onPress}
      style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
    >
      {renderIcon(icon, color)}
    </Pressable>
  );
}

export type TextInputFieldProps = {
  type?: FormInputType;
  label: string;
  labelMode?: FormInputLabelMode;
  error?: string | null;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  clearable?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  controlStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  leadingIcon?: FormInputIcon;
  leadingAction?: FormInputAction;
  trailingIcon?: FormInputIcon;
  trailingAction?: FormInputAction;
} & TextInputProps;

export const TextInputField = forwardRef<TextInput, TextInputFieldProps>(
  function TextInputField(
    {
      containerStyle,
      controlStyle,
      clearable = false,
      disabled = false,
      error,
      helperText,
      inputStyle,
      label,
      labelMode = "static",
      leadingAction,
      leadingIcon,
      placeholder,
      placeholderTextColor,
      readOnly = false,
      required,
      trailingAction,
      trailingIcon,
      type = "text",
      value,
      onBlur,
      onChangeText,
      onFocus,
      ...inputProps
    },
    ref,
  ) {
    const colors = useThemeColors();
    const [focused, setFocused] = useState(false);

    const hasValue = Boolean(value);

    const isPassword = type === "password";
    const [passwordVisible, setPasswordVisible] = useState(false);

    const hasError = Boolean(error);
    const borderColor = hasError
      ? colors.error
      : focused
        ? colors.primary
        : Colors.light.border;
    const accentColor = hasError
      ? colors.error
      : focused
        ? colors.primary
        : colors.textMuted;
    const labelColor = hasError
      ? colors.error
      : focused
        ? colors.primary
        : colors.textMuted;
    const renderedLabel = (
    <Text
      style={[
        styles.label,
        {
          color: labelColor,
        },
        /*required && styles.requiredLabel,*/
      ]}
    >
      {label}
      {required && !readOnly ? " *" : ""}
    </Text>
    );
    const usesWebFieldset = Platform.OS === "web" && labelMode === "static";
    const inputControl = (
      <View
        style={[
          styles.inputContainer,
          usesWebFieldset && styles.webFieldsetControl,
          { borderColor },
          controlStyle,
        ]}
      >
        {leadingAction ? (
          <ActionButton
            {...leadingAction}
            color={accentColor}
            disabled={disabled}
          />
        ) : leadingIcon ? (
          <View style={styles.icon}>
            {renderIcon(leadingIcon, accentColor)}
          </View>
        ) : null}

        <TextInput
          {...inputProps}
          readOnly={readOnly}
          pointerEvents={readOnly ? "none" : "auto"}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor ?? colors.textMuted}
          secureTextEntry={isPassword && !passwordVisible}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          value={value}
          ref={ref}
          onChangeText={onChangeText}
          style={[
            styles.input,
            { color: readOnly ? colors.textMuted : Colors.light.onSurface },
            inputStyle,
          ]}
        />

        {trailingAction ? (
          <ActionButton
            {...trailingAction}
            color={accentColor}
            disabled={disabled}
          />
        ) : trailingIcon ? (
          <View style={styles.icon}>
            {renderIcon(trailingIcon, accentColor)}
          </View>
        ) : null}

        {clearable && hasValue && (
          <ActionButton
            color={accentColor}
            disabled={disabled}
            icon="close"
            onPress={() => onChangeText?.("")}
          />
        )}

        {isPassword && hasValue && (
          <ActionButton
            color={accentColor}
            disabled={disabled}
            icon={passwordVisible ? "eye-off-outline" : "eye-outline"}
            onPress={() => setPasswordVisible((visible) => !visible)}
          />
        )}
      </View>
    );

    return (
    <View style={[styles.container, containerStyle]}>
      {usesWebFieldset ? (
        <fieldset
          className="campo"
          style={{
            border: `1px solid ${borderColor}`,
            borderRadius: 8,
            boxSizing: "border-box",
            margin: 0,
            minWidth: 0,
            padding: 0,
            width: "100%",
          }}
        >
          <legend style={{ marginLeft: 8, paddingLeft: 4, paddingRight: 4 }}>
            <ThemedText
              type="small"
              style={{ color: labelColor }}
            >
              {label}
              {required && !readOnly ? " *" : ""}
            </ThemedText>
          </legend>
          {inputControl}
        </fieldset>
      ) : (
        <>
          {labelMode === "static" && renderedLabel}
          {inputControl}
        </>
      )}

      {error ? (
        <Text style={[styles.feedback, { color: colors.error }]}>{error}</Text>
      ) : helperText ? (
        <Text style={[styles.feedback, { color: colors.textMuted }]}>
          {helperText}
        </Text>
      ) : null}
    </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: "100%",
    marginBottom: 8,
    paddingVertical: 2
  },
  label: {
    zIndex: 9,
    left: 12,
    top: 0,
    position: 'absolute',
    paddingHorizontal: 8,
    backgroundColor: Colors.light.background,
    fontSize: 12,
  },
  /*requiredLabel: {
    fontWeight: "700",
  },*/
  inputContainer: {
    minHeight: 32,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  webFieldsetControl: {
    borderWidth: 0,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 4,
    paddingVertical: 6,
    fontSize: 16,
    outlineStyle: "solid",
    outlineWidth: 0,
  },
  feedback: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 16,
  },
  icon: {
    width: 32,
    minHeight: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  action: {
    width: 40,
    minHeight: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  actionPressed: {
    opacity: 0.6,
  },
});
