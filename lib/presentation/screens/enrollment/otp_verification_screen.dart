import 'dart:async';
import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';
import 'enrollment_success_dialog.dart';

class OTPVerificationScreen extends StatefulWidget {
  final PGModel pg;
  final String applicantName;
  final String phoneNumber;
  final String email;
  final String gender;
  final int age;
  final String occupation;
  final DateTime moveInDate;
  final String sharingType;
  final String message;
  final AppState appState;

  const OTPVerificationScreen({
    super.key,
    required this.pg,
    required this.applicantName,
    required this.phoneNumber,
    required this.email,
    required this.gender,
    required this.age,
    required this.occupation,
    required this.moveInDate,
    required this.sharingType,
    required this.message,
    required this.appState,
  });

  @override
  State<OTPVerificationScreen> createState() => _OTPVerificationScreenState();
}

class _OTPVerificationScreenState extends State<OTPVerificationScreen> {
  final List<TextEditingController> _controllers = List.generate(
    6,
    (_) => TextEditingController(),
  );
  final List<FocusNode> _focusNodes = List.generate(6, (_) => FocusNode());

  int _resendSeconds = 28;
  Timer? _timer;
  bool _isSubmitting = false;
  String? _errorMessage;

  @override
  void initState() {
    super.initState();
    _startResendTimer();
    widget.appState.requestOTP(widget.phoneNumber);
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _focusNodes[0].requestFocus();
    });
  }

  void _startResendTimer() {
    _resendSeconds = 28;
    _timer?.cancel();
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_resendSeconds > 0) {
        setState(() => _resendSeconds--);
      } else {
        timer.cancel();
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    for (final c in _controllers) {
      c.dispose();
    }
    for (final f in _focusNodes) {
      f.dispose();
    }
    super.dispose();
  }

  String get _enteredCode => _controllers.map((c) => c.text).join();

  void _onDigitChanged(int index, String value) {
    if (value.isNotEmpty) {
      if (index < 5) {
        _focusNodes[index + 1].requestFocus();
      } else {
        _focusNodes[index].unfocus();
        _verifyAndSubmit();
      }
    }
  }

  Future<void> _verifyAndSubmit() async {
    final code = _enteredCode;
    if (code.length < 6) {
      setState(() => _errorMessage = 'Please enter all 6 digits');
      return;
    }

    setState(() {
      _isSubmitting = true;
      _errorMessage = null;
    });

    await Future.delayed(const Duration(milliseconds: 600));

    final isValid = widget.appState.verifyOTP(code);
    if (!isValid) {
      setState(() {
        _isSubmitting = false;
        _errorMessage = 'Invalid code. Use demo OTP: 482100';
      });
      return;
    }

    await widget.appState.submitEnrollment(
      pg: widget.pg,
      applicantName: widget.applicantName,
      applicantPhone: widget.phoneNumber,
      applicantEmail: widget.email,
      applicantGender: widget.gender,
      applicantAge: widget.age,
      occupation: widget.occupation,
      moveInDate: widget.moveInDate,
      sharingType: widget.sharingType,
      message: widget.message,
    );

    setState(() => _isSubmitting = false);

    if (mounted) {
      Navigator.pop(context);
      showDialog(
        context: context,
        barrierDismissible: false,
        builder: (_) => EnrollmentSuccessDialog(
          pg: widget.pg,
          applicantName: widget.applicantName,
          moveInDate: widget.moveInDate,
          sharingType: widget.sharingType,
        ),
      );
    }
  }

  void _autofillDemoCode() {
    const demo = '482100';
    for (int i = 0; i < 6; i++) {
      _controllers[i].text = demo[i];
    }
    _verifyAndSubmit();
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
                16,
                10,
              ),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(
                      Icons.arrow_back_ios_rounded,
                      size: 18,
                      color: t.foreground,
                    ),
                    onPressed: () => Navigator.pop(context),
                  ),
                  Expanded(
                    child: Text(
                      'Verify your number',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.symmetric(
                  horizontal: 20,
                  vertical: 20,
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      width: 52,
                      height: 52,
                      decoration: BoxDecoration(
                        color: t.palette.softBg,
                        shape: BoxShape.circle,
                        border: Border.all(color: t.palette.softBorder),
                      ),
                      child: Icon(
                        Icons.verified_user_rounded,
                        color: t.palette.text,
                        size: 24,
                      ),
                    ),
                    const SizedBox(height: 18),
                    Text(
                      'Enter the 6-digit code',
                      style: AppTypography.displaySmall(color: t.foreground),
                    ),
                    const SizedBox(height: 6),
                    RichText(
                      text: TextSpan(
                        style: AppTypography.bodyMedium(color: t.fgMuted),
                        children: [
                          const TextSpan(text: 'Sent to '),
                          TextSpan(
                            text: widget.phoneNumber,
                            style: AppTypography.monoPrice(
                              color: t.palette.text,
                            ).copyWith(fontSize: 13),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 24),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: List.generate(6, (index) {
                        return SizedBox(
                          width: 44,
                          height: 52,
                          child: TextField(
                            controller: _controllers[index],
                            focusNode: _focusNodes[index],
                            keyboardType: TextInputType.number,
                            textAlign: TextAlign.center,
                            maxLength: 1,
                            style: AppTypography.monoPrice(color: t.foreground)
                                .copyWith(
                                  fontSize: 18,
                                  fontWeight: FontWeight.bold,
                                ),
                            decoration: const InputDecoration(
                              counterText: '',
                              contentPadding: EdgeInsets.zero,
                            ),
                            onChanged: (val) {
                              if (val.isEmpty && index > 0) {
                                _focusNodes[index - 1].requestFocus();
                              } else {
                                _onDigitChanged(index, val);
                              }
                            },
                          ),
                        );
                      }),
                    ),
                    const SizedBox(height: 12),
                    if (_errorMessage != null) ...[
                      Text(
                        _errorMessage!,
                        style: TextStyle(color: t.danger.fg, fontSize: 12),
                      ),
                      const SizedBox(height: 8),
                    ],
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          _resendSeconds > 0
                              ? 'Resend OTP in 00:${_resendSeconds.toString().padLeft(2, '0')}'
                              : 'Didn\'t get OTP?',
                          style: AppTypography.bodySmall(color: t.fgMuted),
                        ),
                        if (_resendSeconds == 0)
                          TextButton(
                            onPressed: () {
                              widget.appState.requestOTP(widget.phoneNumber);
                              _startResendTimer();
                            },
                            child: Text(
                              'Resend Code',
                              style: AppTypography.button(
                                color: t.palette.text,
                              ),
                            ),
                          )
                        else
                          TextButton.icon(
                            onPressed: _autofillDemoCode,
                            icon: Icon(
                              Icons.flash_on_rounded,
                              size: 14,
                              color: t.palette.text,
                            ),
                            label: Text(
                              'Demo Fill (482100)',
                              style: AppTypography.monoBadge(
                                color: t.palette.text,
                              ).copyWith(fontSize: 10),
                            ),
                          ),
                      ],
                    ),
                    const SizedBox(height: 24),
                    AppGlassButton(
                      label: 'Verify & Submit Enrollment',
                      expand: true,
                      isLoading: _isSubmitting,
                      onPressed: _verifyAndSubmit,
                    ),
                    const SizedBox(height: 20),
                    AppGlassCard(
                      tone: AppGlassCardTone.subtle,
                      child: Row(
                        children: [
                          Icon(
                            Icons.info_outline_rounded,
                            color: t.palette.text,
                            size: 20,
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Text(
                              'Your personal details will be securely saved to your profile so you never need to type them again.',
                              style: AppTypography.bodySmall(color: t.fgMuted),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
