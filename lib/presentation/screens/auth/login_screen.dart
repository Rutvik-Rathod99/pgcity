import 'dart:async';
import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/data/models/user_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/screens/profile/privacy_policy_modal.dart';
import 'package:pgcity/presentation/screens/profile/terms_conditions_modal.dart';
import 'package:pgcity/presentation/widgets/appearance_quick_controls.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class LoginScreen extends StatefulWidget {
  final AppState appState;
  final bool isDismissible;

  const LoginScreen({
    super.key,
    required this.appState,
    this.isDismissible = true,
  });

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  int _authModeIndex = 0;

  final TextEditingController _otpPhoneController = TextEditingController(
    text: '9876543210',
  );
  final List<TextEditingController> _otpDigitControllers = List.generate(
    6,
    (_) => TextEditingController(),
  );
  final List<FocusNode> _otpFocusNodes = List.generate(6, (_) => FocusNode());
  bool _otpSent = false;
  int _countdown = 30;
  Timer? _timer;

  final TextEditingController _passPhoneController = TextEditingController(
    text: '9876543210',
  );
  final TextEditingController _passController = TextEditingController(
    text: 'pgcity123',
  );
  bool _obscurePhonePass = true;

  final TextEditingController _emailController = TextEditingController(
    text: 'yuvraj.mehta@gmail.com',
  );
  final TextEditingController _emailPassController = TextEditingController(
    text: 'pgcity123',
  );
  bool _obscureEmailPass = true;

  bool _isLoading = false;

  @override
  void dispose() {
    _timer?.cancel();
    _otpPhoneController.dispose();
    for (final c in _otpDigitControllers) {
      c.dispose();
    }
    for (final f in _otpFocusNodes) {
      f.dispose();
    }
    _passPhoneController.dispose();
    _passController.dispose();
    _emailController.dispose();
    _emailPassController.dispose();
    super.dispose();
  }

  void _startCountdown() {
    _timer?.cancel();
    setState(() {
      _otpSent = true;
      _countdown = 30;
    });
    _timer = Timer.periodic(const Duration(seconds: 1), (t) {
      if (_countdown > 0) {
        setState(() => _countdown--);
      } else {
        t.cancel();
      }
    });
  }

  void _autoFillDemoOTP() {
    const demoOtp = '482100';
    for (int i = 0; i < 6; i++) {
      _otpDigitControllers[i].text = demoOtp[i];
    }
    setState(() {});
  }

  Future<void> _handlePhoneOtpLogin() async {
    final phone = _otpPhoneController.text.trim();
    if (phone.isEmpty || phone.length < 10) {
      _showToast('Please enter a valid 10-digit phone number', isError: true);
      return;
    }

    if (!_otpSent) {
      _startCountdown();
      widget.appState.requestOTP(phone);
      _showToast('OTP sent to +91 $phone (Demo code: 482100)');
      return;
    }

    final enteredOtp = _otpDigitControllers.map((c) => c.text).join();
    if (enteredOtp.length < 6) {
      _showToast('Please enter the 6-digit OTP', isError: true);
      return;
    }

    if (!widget.appState.verifyOTP(enteredOtp)) {
      _showToast('Invalid OTP. Use demo code 482100', isError: true);
      return;
    }

    setState(() => _isLoading = true);
    await widget.appState.loginWithPhoneOtp(phone, enteredOtp);
    setState(() => _isLoading = false);

    if (mounted) {
      _showToast('Welcome back, ${_currentUserOrFallback()}!');
      Navigator.pop(context);
    }
  }

  Future<void> _handlePhonePasswordLogin() async {
    final phone = _passPhoneController.text.trim();
    final pass = _passController.text.trim();

    if (phone.isEmpty || phone.length < 10) {
      _showToast('Please enter a valid mobile number', isError: true);
      return;
    }
    if (pass.isEmpty) {
      _showToast('Please enter your password', isError: true);
      return;
    }

    setState(() => _isLoading = true);
    await widget.appState.loginWithPhonePassword(phone, pass);
    setState(() => _isLoading = false);

    if (mounted) {
      _showToast('Welcome back, ${_currentUserOrFallback()}!');
      Navigator.pop(context);
    }
  }

  Future<void> _handleEmailPasswordLogin() async {
    final email = _emailController.text.trim();
    final pass = _emailPassController.text.trim();

    if (email.isEmpty || !email.contains('@')) {
      _showToast('Please enter a valid email address', isError: true);
      return;
    }
    if (pass.isEmpty) {
      _showToast('Please enter your password', isError: true);
      return;
    }

    setState(() => _isLoading = true);
    await widget.appState.loginWithEmailPassword(email, pass);
    setState(() => _isLoading = false);

    if (mounted) {
      _showToast('Welcome back, ${_currentUserOrFallback()}!');
      Navigator.pop(context);
    }
  }

  Future<void> _handleGoogleSignIn() async {
    setState(() => _isLoading = true);
    await widget.appState.loginWithGoogle();
    setState(() => _isLoading = false);

    if (mounted) {
      _showToast(
        'Signed in with Google as ${widget.appState.currentUser?.fullName}',
      );
      Navigator.pop(context);
    }
  }

  Future<void> _handleAppleSignIn() async {
    setState(() => _isLoading = true);
    await widget.appState.loginWithApple();
    setState(() => _isLoading = false);

    if (mounted) {
      _showToast(
        'Signed in with Apple ID as ${widget.appState.currentUser?.fullName}',
      );
      Navigator.pop(context);
    }
  }

  void _openSignUpSheet() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) => _SignUpSheet(appState: widget.appState),
    ).then((signedUp) {
      if (signedUp == true && mounted) {
        Navigator.pop(context);
      }
    });
  }

  String _currentUserOrFallback() {
    return widget.appState.currentUser?.fullName ?? 'Resident';
  }

  void _showToast(String msg, {bool isError = false}) {
    if (!mounted) return;
    final t = context.tokens;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(msg),
        backgroundColor: isError ? t.danger.fg : t.palette.solidBg,
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(
                8,
                MediaQuery.of(context).padding.top + 8,
                14,
                10,
              ),
              child: Row(
                children: [
                  if (widget.isDismissible)
                    IconButton(
                      icon: Icon(Icons.close_rounded, color: t.foreground),
                      onPressed: () => Navigator.pop(context),
                    )
                  else
                    const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      'Sign In to PGCity',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                  ),
                  AppearanceQuickControls(appState: widget.appState),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: EdgeInsets.fromLTRB(
                  20,
                  16,
                  20,
                  MediaQuery.of(context).padding.bottom + 24,
                ),
                children: [
                  // 1. Glass Header Banner
                  AppGlassCard(
                    tone: AppGlassCardTone.elevated,
                    child: Row(
                      children: [
                        Container(
                          width: 48,
                          height: 48,
                          decoration: BoxDecoration(
                            gradient: t.colorTheme.gradient,
                            borderRadius: BorderRadius.circular(
                              t.controlRadius,
                            ),
                          ),
                          child: Transform.rotate(
                            angle: 0.785398,
                            child: const Icon(
                              Icons.push_pin_rounded,
                              color: Colors.white,
                              size: 24,
                            ),
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'PGCity Ahmedabad',
                                style: AppTypography.displaySmall(
                                  color: t.foreground,
                                ),
                              ),
                              const SizedBox(height: 3),
                              Text(
                                'Find, verify & enroll in curated PGs across Ahmedabad.',
                                style: AppTypography.bodySmall(
                                  color: t.fgMuted,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 18),

                  // 2. Auth Mode Segmented Selector
                  Container(
                    padding: const EdgeInsets.all(4),
                    decoration: BoxDecoration(
                      color: t.surfaceControl,
                      borderRadius: BorderRadius.circular(t.controlRadius),
                      border: Border.all(
                        color: t.isGlass ? t.borderStrong : t.border,
                      ),
                    ),
                    child: Row(
                      children: [
                        _buildAuthTab(t, 0, 'Phone + OTP', Icons.sms_outlined),
                        _buildAuthTab(
                          t,
                          1,
                          'Phone + Pass',
                          Icons.phone_android_rounded,
                        ),
                        _buildAuthTab(
                          t,
                          2,
                          'Email + Pass',
                          Icons.email_outlined,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),

                  // 3. Dynamic Form Card
                  AppGlassCard(
                    child: AnimatedSwitcher(
                      duration: const Duration(milliseconds: 220),
                      child: _buildSelectedAuthForm(t),
                    ),
                  ),
                  const SizedBox(height: 20),

                  // 4. "OR CONTINUE WITH" Divider
                  Row(
                    children: [
                      Expanded(child: Divider(color: t.hairline)),
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        child: Text(
                          'OR CONTINUE WITH',
                          style: AppTypography.monoBadge(
                            color: t.fgSubtle,
                          ).copyWith(fontSize: 10),
                        ),
                      ),
                      Expanded(child: Divider(color: t.hairline)),
                    ],
                  ),
                  const SizedBox(height: 16),

                  // 5. Google Sign-In Button
                  AppGlassControl(
                    padding: const EdgeInsets.symmetric(vertical: 13),
                    onTap: _isLoading ? null : _handleGoogleSignIn,
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Container(
                          width: 22,
                          height: 22,
                          decoration: const BoxDecoration(
                            color: Colors.white,
                            shape: BoxShape.circle,
                          ),
                          child: const Center(
                            child: Text(
                              'G',
                              style: TextStyle(
                                color: Color(0xFF4285F4),
                                fontWeight: FontWeight.w900,
                                fontSize: 15,
                              ),
                            ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        Text(
                          'Continue with Google',
                          style: AppTypography.titleSmall(color: t.foreground),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 10),

                  // 6. Apple Sign-In Button
                  ElevatedButton(
                    onPressed: _isLoading ? null : _handleAppleSignIn,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.black,
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(t.controlRadius),
                      ),
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      elevation: 0,
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(
                          Icons.apple_rounded,
                          color: Colors.white,
                          size: 22,
                        ),
                        const SizedBox(width: 8),
                        Text(
                          'Sign in with Apple',
                          style: AppTypography.titleSmall(color: Colors.white),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 20),

                  // 7. Sign Up & Guest Row
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(
                        'Don\'t have an account? ',
                        style: AppTypography.bodySmall(color: t.fgMuted),
                      ),
                      GestureDetector(
                        onTap: _openSignUpSheet,
                        child: Text(
                          'Create Account',
                          style: AppTypography.titleSmall(
                            color: t.palette.text,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),

                  if (widget.isDismissible)
                    Center(
                      child: TextButton(
                        onPressed: () => Navigator.pop(context),
                        child: Text(
                          'Skip & Explore as Guest →',
                          style: AppTypography.bodySmall(color: t.fgMuted),
                        ),
                      ),
                    ),

                  const SizedBox(height: 14),
                  Divider(color: t.hairline),
                  const SizedBox(height: 12),

                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      GestureDetector(
                        onTap: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) => const TermsConditionsModal(),
                            ),
                          );
                        },
                        child: Text(
                          'Terms & Conditions',
                          style: AppTypography.monoLabel(color: t.fgMuted)
                              .copyWith(
                                fontSize: 11,
                                decoration: TextDecoration.underline,
                              ),
                        ),
                      ),
                      Text(
                        ' · ',
                        style: AppTypography.monoLabel(color: t.fgSubtle),
                      ),
                      GestureDetector(
                        onTap: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) => const PrivacyPolicyModal(),
                            ),
                          );
                        },
                        child: Text(
                          'Privacy Policy',
                          style: AppTypography.monoLabel(color: t.fgMuted)
                              .copyWith(
                                fontSize: 11,
                                decoration: TextDecoration.underline,
                              ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  Center(
                    child: AppStatusChip(
                      label:
                          'PGCity ${widget.appState.appFullVersion} · Ahmedabad',
                      tone: AppStatusTone.neutral,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAuthTab(
    AppAppearanceTokens t,
    int index,
    String label,
    IconData icon,
  ) {
    final isSelected = _authModeIndex == index;
    return Expanded(
      child: GestureDetector(
        onTap: () => setState(() => _authModeIndex = index),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 180),
          padding: const EdgeInsets.symmetric(vertical: 10),
          decoration: BoxDecoration(
            color: isSelected ? t.pillActiveBg : Colors.transparent,
            borderRadius: BorderRadius.circular(
              (t.controlRadius - 2).clamp(4, 14),
            ),
            border: isSelected
                ? Border.all(color: t.pillActiveBorder)
                : Border.all(color: Colors.transparent),
            boxShadow: isSelected ? t.pillShadows : null,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(
                icon,
                size: 16,
                color: isSelected ? t.palette.text : t.fgMuted,
              ),
              const SizedBox(height: 3),
              Text(
                label,
                style:
                    AppTypography.bodySmall(
                      color: isSelected ? t.foreground : t.fgMuted,
                    ).copyWith(
                      fontSize: 10.5,
                      fontWeight: isSelected
                          ? FontWeight.w700
                          : FontWeight.w500,
                    ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSelectedAuthForm(AppAppearanceTokens t) {
    switch (_authModeIndex) {
      case 0:
        return _buildPhoneOtpForm(t);
      case 1:
        return _buildPhonePasswordForm(t);
      case 2:
        return _buildEmailPasswordForm(t);
      default:
        return _buildPhoneOtpForm(t);
    }
  }

  Widget _buildPhoneOtpForm(AppAppearanceTokens t) {
    return Column(
      key: const ValueKey('phone_otp_form'),
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Mobile Number & SMS OTP',
          style: AppTypography.titleMedium(color: t.foreground),
        ),
        const SizedBox(height: 4),
        Text(
          'Enter your 10-digit mobile number to receive a secure OTP verification code.',
          style: AppTypography.bodySmall(color: t.fgMuted),
        ),
        const SizedBox(height: 14),
        Row(
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 14),
              decoration: BoxDecoration(
                color: t.surfaceSubtle,
                borderRadius: BorderRadius.circular(t.controlRadius),
                border: Border.all(color: t.hairline),
              ),
              child: Text(
                '🇮🇳 +91',
                style: AppTypography.titleSmall(color: t.foreground),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: TextField(
                controller: _otpPhoneController,
                keyboardType: TextInputType.phone,
                maxLength: 10,
                style: TextStyle(color: t.foreground),
                decoration: const InputDecoration(
                  hintText: '9876543210',
                  counterText: '',
                ),
              ),
            ),
          ],
        ),
        if (_otpSent) ...[
          const SizedBox(height: 16),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'Enter 6-Digit OTP',
                style: AppTypography.titleSmall(color: t.foreground),
              ),
              Text(
                _countdown > 0 ? 'Resend in ${_countdown}s' : 'Code Expired',
                style: AppTypography.monoBadge(color: t.palette.text),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: List.generate(6, (index) {
              return SizedBox(
                width: 42,
                height: 48,
                child: TextField(
                  controller: _otpDigitControllers[index],
                  focusNode: _otpFocusNodes[index],
                  keyboardType: TextInputType.number,
                  textAlign: TextAlign.center,
                  maxLength: 1,
                  style: AppTypography.titleMedium(
                    color: t.foreground,
                  ).copyWith(fontSize: 18),
                  decoration: const InputDecoration(
                    counterText: '',
                    contentPadding: EdgeInsets.zero,
                  ),
                  onChanged: (val) {
                    if (val.isNotEmpty && index < 5) {
                      _otpFocusNodes[index + 1].requestFocus();
                    } else if (val.isEmpty && index > 0) {
                      _otpFocusNodes[index - 1].requestFocus();
                    }
                  },
                ),
              );
            }),
          ),
          const SizedBox(height: 10),
          Center(
            child: TextButton.icon(
              onPressed: _autoFillDemoOTP,
              icon: Icon(Icons.bolt_rounded, size: 16, color: t.palette.text),
              label: Text(
                'Auto-fill Demo Code (482100)',
                style: AppTypography.monoBadge(color: t.palette.text),
              ),
            ),
          ),
        ],
        const SizedBox(height: 16),
        AppGlassButton(
          label: _otpSent ? 'Verify OTP & Sign In' : 'Send OTP Code',
          expand: true,
          isLoading: _isLoading,
          onPressed: _handlePhoneOtpLogin,
        ),
      ],
    );
  }

  Widget _buildPhonePasswordForm(AppAppearanceTokens t) {
    return Column(
      key: const ValueKey('phone_pass_form'),
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Mobile Number & Password',
          style: AppTypography.titleMedium(color: t.foreground),
        ),
        const SizedBox(height: 4),
        Text(
          'Sign in with your registered phone number and account password.',
          style: AppTypography.bodySmall(color: t.fgMuted),
        ),
        const SizedBox(height: 14),
        Row(
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 14),
              decoration: BoxDecoration(
                color: t.surfaceSubtle,
                borderRadius: BorderRadius.circular(t.controlRadius),
                border: Border.all(color: t.hairline),
              ),
              child: Text(
                '🇮🇳 +91',
                style: AppTypography.titleSmall(color: t.foreground),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: TextField(
                controller: _passPhoneController,
                keyboardType: TextInputType.phone,
                maxLength: 10,
                style: TextStyle(color: t.foreground),
                decoration: const InputDecoration(
                  hintText: '9876543210',
                  counterText: '',
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _passController,
          obscureText: _obscurePhonePass,
          style: TextStyle(color: t.foreground),
          decoration: InputDecoration(
            hintText: 'Enter account password',
            prefixIcon: Icon(
              Icons.lock_outline_rounded,
              size: 20,
              color: t.fgMuted,
            ),
            suffixIcon: IconButton(
              icon: Icon(
                _obscurePhonePass
                    ? Icons.visibility_off_outlined
                    : Icons.visibility_outlined,
                size: 20,
                color: t.fgMuted,
              ),
              onPressed: () =>
                  setState(() => _obscurePhonePass = !_obscurePhonePass),
            ),
          ),
        ),
        const SizedBox(height: 18),
        AppGlassButton(
          label: 'Sign In with Password',
          expand: true,
          isLoading: _isLoading,
          onPressed: _handlePhonePasswordLogin,
        ),
      ],
    );
  }

  Widget _buildEmailPasswordForm(AppAppearanceTokens t) {
    return Column(
      key: const ValueKey('email_pass_form'),
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Email Address & Password',
          style: AppTypography.titleMedium(color: t.foreground),
        ),
        const SizedBox(height: 4),
        Text(
          'Sign in with your email credentials.',
          style: AppTypography.bodySmall(color: t.fgMuted),
        ),
        const SizedBox(height: 14),
        TextField(
          controller: _emailController,
          keyboardType: TextInputType.emailAddress,
          style: TextStyle(color: t.foreground),
          decoration: InputDecoration(
            hintText: 'student@example.com',
            prefixIcon: Icon(Icons.email_outlined, size: 20, color: t.fgMuted),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _emailPassController,
          obscureText: _obscureEmailPass,
          style: TextStyle(color: t.foreground),
          decoration: InputDecoration(
            hintText: 'Enter password',
            prefixIcon: Icon(
              Icons.lock_outline_rounded,
              size: 20,
              color: t.fgMuted,
            ),
            suffixIcon: IconButton(
              icon: Icon(
                _obscureEmailPass
                    ? Icons.visibility_off_outlined
                    : Icons.visibility_outlined,
                size: 20,
                color: t.fgMuted,
              ),
              onPressed: () =>
                  setState(() => _obscureEmailPass = !_obscureEmailPass),
            ),
          ),
        ),
        const SizedBox(height: 6),
        Align(
          alignment: Alignment.centerRight,
          child: TextButton(
            onPressed: () =>
                _showToast('Demo reset link sent to ${_emailController.text}'),
            child: Text(
              'Forgot Password?',
              style: AppTypography.bodySmall(color: t.palette.text),
            ),
          ),
        ),
        const SizedBox(height: 10),
        AppGlassButton(
          label: 'Sign In with Email',
          expand: true,
          isLoading: _isLoading,
          onPressed: _handleEmailPasswordLogin,
        ),
      ],
    );
  }
}

class _SignUpSheet extends StatefulWidget {
  final AppState appState;

  const _SignUpSheet({required this.appState});

  @override
  State<_SignUpSheet> createState() => _SignUpSheetState();
}

class _SignUpSheetState extends State<_SignUpSheet> {
  final _nameController = TextEditingController();
  final _phoneController = TextEditingController();
  final _emailController = TextEditingController();
  final _occupationController = TextEditingController(
    text: 'Ahmedabad University',
  );
  UserGender _gender = UserGender.male;
  bool _isLoading = false;

  @override
  void dispose() {
    _nameController.dispose();
    _phoneController.dispose();
    _emailController.dispose();
    _occupationController.dispose();
    super.dispose();
  }

  Future<void> _submitRegister() async {
    final name = _nameController.text.trim();
    final phone = _phoneController.text.trim();
    final email = _emailController.text.trim();

    if (name.isEmpty) {
      _showToast('Please enter your full name', isError: true);
      return;
    }
    if (phone.isEmpty || phone.length < 10) {
      _showToast('Please enter a valid mobile number', isError: true);
      return;
    }
    if (email.isEmpty || !email.contains('@')) {
      _showToast('Please enter a valid email', isError: true);
      return;
    }

    setState(() => _isLoading = true);
    await widget.appState.registerUser(
      fullName: name,
      mobileNumber: phone.startsWith('+') ? phone : '+91 $phone',
      email: email,
      occupation: _occupationController.text.trim(),
      gender: _gender,
      authProvider: AuthProvider.phoneOtp,
    );
    setState(() => _isLoading = false);

    if (mounted) {
      Navigator.pop(context, true);
    }
  }

  void _showToast(String msg, {bool isError = false}) {
    final t = context.tokens;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(msg),
        backgroundColor: isError ? t.danger.fg : t.palette.solidBg,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      padding: EdgeInsets.fromLTRB(
        20,
        8,
        20,
        MediaQuery.of(context).viewInsets.bottom + 24,
      ),
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const AppSheetDragHandle(),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Create PGCity Account',
                  style: AppTypography.titleLarge(color: t.foreground),
                ),
                IconButton(
                  icon: Icon(Icons.close_rounded, color: t.fgMuted),
                  onPressed: () => Navigator.pop(context),
                ),
              ],
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _nameController,
              style: TextStyle(color: t.foreground),
              decoration: const InputDecoration(
                labelText: 'Full Name',
                hintText: 'e.g. Yuvraj Mehta',
              ),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _phoneController,
              keyboardType: TextInputType.phone,
              style: TextStyle(color: t.foreground),
              decoration: const InputDecoration(
                labelText: 'Mobile Number',
                hintText: '9876543210',
              ),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _emailController,
              keyboardType: TextInputType.emailAddress,
              style: TextStyle(color: t.foreground),
              decoration: const InputDecoration(
                labelText: 'Email Address',
                hintText: 'yuvraj@gmail.com',
              ),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _occupationController,
              style: TextStyle(color: t.foreground),
              decoration: const InputDecoration(
                labelText: 'College / Workplace',
                hintText: 'e.g. Nirma University / TCS',
              ),
            ),
            const SizedBox(height: 12),
            Text(
              'Gender',
              style: AppTypography.titleSmall(color: t.foreground),
            ),
            const SizedBox(height: 6),
            Row(
              children: UserGender.values.map((g) {
                final isSelected = _gender == g;
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: AppGlassControl(
                    isPill: true,
                    isSelected: isSelected,
                    padding: const EdgeInsets.symmetric(
                      horizontal: 14,
                      vertical: 8,
                    ),
                    onTap: () => setState(() => _gender = g),
                    child: Text(
                      g.label,
                      style: AppTypography.bodySmall(
                        color: isSelected ? t.foreground : t.fgMuted,
                      ).copyWith(fontWeight: FontWeight.w600),
                    ),
                  ),
                );
              }).toList(),
            ),
            const SizedBox(height: 20),
            AppGlassButton(
              label: 'Create Account & Sign In',
              expand: true,
              isLoading: _isLoading,
              onPressed: _submitRegister,
            ),
          ],
        ),
      ),
    );
  }
}
