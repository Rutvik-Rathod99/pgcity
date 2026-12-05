import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/data/models/user_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';
import 'enrollment_success_dialog.dart';
import 'otp_verification_screen.dart';

class EnrollmentSheet extends StatefulWidget {
  final PGModel pg;
  final AppState appState;

  const EnrollmentSheet({super.key, required this.pg, required this.appState});

  @override
  State<EnrollmentSheet> createState() => _EnrollmentSheetState();
}

class _EnrollmentSheetState extends State<EnrollmentSheet> {
  final _formKey = GlobalKey<FormState>();

  late TextEditingController _nameController;
  late TextEditingController _phoneController;
  late TextEditingController _emailController;
  late TextEditingController _ageController;
  late TextEditingController _occupationController;
  late TextEditingController _messageController;

  late String _selectedGender;
  late String _selectedSharing;
  late DateTime _selectedMoveInDate;

  @override
  void initState() {
    super.initState();
    final user = widget.appState.currentUser;

    _nameController = TextEditingController(text: user?.fullName ?? '');
    _phoneController = TextEditingController(
      text: user?.mobileNumber ?? '+91 98765 43210',
    );
    _emailController = TextEditingController(
      text: user?.email ?? 'yuvraj@email.com',
    );
    _ageController = TextEditingController(
      text: user != null ? '${user.age}' : '21',
    );
    _occupationController = TextEditingController(
      text: user?.occupation ?? 'XYZ College of Engineering',
    );
    _messageController = TextEditingController();

    _selectedGender = user != null ? user.gender.label : 'Male';
    _selectedSharing = user?.preferredSharing ?? '2 Sharing';
    _selectedMoveInDate =
        user?.moveInDate ?? DateTime.now().add(const Duration(days: 30));
  }

  @override
  void dispose() {
    _nameController.dispose();
    _phoneController.dispose();
    _emailController.dispose();
    _ageController.dispose();
    _occupationController.dispose();
    _messageController.dispose();
    super.dispose();
  }

  Future<void> _selectMoveInDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedMoveInDate,
      firstDate: DateTime.now(),
      lastDate: DateTime.now().add(const Duration(days: 180)),
    );
    if (picked != null) {
      setState(() => _selectedMoveInDate = picked);
    }
  }

  void _onContinue() {
    if (!_formKey.currentState!.validate()) return;

    final user = widget.appState.currentUser;
    final phone = _phoneController.text.trim();
    final isAlreadyVerified =
        user?.isVerified == true && user?.mobileNumber == phone;

    final updatedUser = UserModel(
      id: user?.id ?? 'usr_${DateTime.now().millisecondsSinceEpoch}',
      fullName: _nameController.text.trim(),
      mobileNumber: phone,
      email: _emailController.text.trim(),
      gender: _selectedGender == 'Female'
          ? UserGender.female
          : (_selectedGender == 'Other' ? UserGender.other : UserGender.male),
      age: int.tryParse(_ageController.text) ?? 21,
      occupation: _occupationController.text.trim(),
      moveInDate: _selectedMoveInDate,
      preferredSharing: _selectedSharing,
      isVerified: isAlreadyVerified,
      createdAt: user?.createdAt ?? DateTime.now(),
    );

    widget.appState.saveUserProfile(updatedUser);

    if (!isAlreadyVerified) {
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => OTPVerificationScreen(
            pg: widget.pg,
            applicantName: _nameController.text.trim(),
            phoneNumber: phone,
            email: _emailController.text.trim(),
            gender: _selectedGender,
            age: int.tryParse(_ageController.text) ?? 21,
            occupation: _occupationController.text.trim(),
            moveInDate: _selectedMoveInDate,
            sharingType: _selectedSharing,
            message: _messageController.text.trim(),
            appState: widget.appState,
          ),
        ),
      );
    } else {
      widget.appState.submitEnrollment(
        pg: widget.pg,
        applicantName: _nameController.text.trim(),
        applicantPhone: phone,
        applicantEmail: _emailController.text.trim(),
        applicantGender: _selectedGender,
        applicantAge: int.tryParse(_ageController.text) ?? 21,
        occupation: _occupationController.text.trim(),
        moveInDate: _selectedMoveInDate,
        sharingType: _selectedSharing,
        message: _messageController.text.trim(),
      );

      Navigator.pop(context);
      showDialog(
        context: context,
        barrierDismissible: false,
        builder: (_) => EnrollmentSuccessDialog(
          pg: widget.pg,
          applicantName: _nameController.text.trim(),
          moveInDate: _selectedMoveInDate,
          sharingType: _selectedSharing,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      maxHeightFraction: 0.9,
      padding: EdgeInsets.zero,
      child: Column(
        children: [
          const AppSheetDragHandle(),
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 2, 12, 10),
            child: Row(
              children: [
                IconButton(
                  icon: Icon(
                    Icons.close_rounded,
                    size: 20,
                    color: t.foreground,
                  ),
                  onPressed: () => Navigator.pop(context),
                ),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Enroll — ${widget.pg.name}',
                        style: AppTypography.titleSmall(color: t.foreground),
                        overflow: TextOverflow.ellipsis,
                      ),
                      Text(
                        'Step 1 of 2 · Your Details',
                        style: AppTypography.bodySmall(color: t.fgMuted),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Divider(color: t.hairline),
          Expanded(
            child: Form(
              key: _formKey,
              child: ListView(
                padding: EdgeInsets.fromLTRB(
                  20,
                  14,
                  20,
                  MediaQuery.of(context).viewInsets.bottom + 24,
                ),
                children: [
                  AppGlassCard(
                    tone: AppGlassCardTone.accent,
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 10,
                    ),
                    margin: const EdgeInsets.only(bottom: 16),
                    child: Row(
                      children: [
                        Icon(
                          Icons.flash_on_rounded,
                          size: 16,
                          color: t.palette.text,
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            'Details pre-filled from your saved profile.',
                            style: AppTypography.bodySmall(
                              color: t.palette.text,
                            ).copyWith(fontWeight: FontWeight.w600),
                          ),
                        ),
                      ],
                    ),
                  ),
                  _buildFieldLabel(t, 'Full Name'),
                  TextFormField(
                    controller: _nameController,
                    style: TextStyle(fontSize: 14, color: t.foreground),
                    validator: (val) =>
                        val == null || val.isEmpty ? 'Required' : null,
                    decoration: const InputDecoration(
                      hintText: 'Enter full name',
                    ),
                  ),
                  const SizedBox(height: 14),
                  _buildFieldLabel(t, 'Mobile Number'),
                  TextFormField(
                    controller: _phoneController,
                    keyboardType: TextInputType.phone,
                    style: TextStyle(fontSize: 14, color: t.foreground),
                    validator: (val) =>
                        val == null || val.isEmpty ? 'Required' : null,
                    decoration: const InputDecoration(
                      hintText: '+91 XXXXX XXXXX',
                    ),
                  ),
                  const SizedBox(height: 14),
                  _buildFieldLabel(t, 'Email Address'),
                  TextFormField(
                    controller: _emailController,
                    keyboardType: TextInputType.emailAddress,
                    style: TextStyle(fontSize: 14, color: t.foreground),
                    validator: (val) =>
                        val == null || val.isEmpty ? 'Required' : null,
                    decoration: const InputDecoration(
                      hintText: 'Enter email address',
                    ),
                  ),
                  const SizedBox(height: 14),
                  _buildFieldLabel(t, 'Gender'),
                  Row(
                    children: ['Male', 'Female', 'Other'].map((g) {
                      final isSel = _selectedGender == g;
                      return Padding(
                        padding: const EdgeInsets.only(right: 8),
                        child: AppGlassControl(
                          isPill: true,
                          isSelected: isSel,
                          padding: const EdgeInsets.symmetric(
                            horizontal: 14,
                            vertical: 8,
                          ),
                          onTap: () => setState(() => _selectedGender = g),
                          child: Text(
                            g,
                            style: AppTypography.bodySmall(
                              color: isSel ? t.foreground : t.fgMuted,
                            ).copyWith(fontWeight: FontWeight.w600),
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 14),
                  Row(
                    children: [
                      Expanded(
                        flex: 1,
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            _buildFieldLabel(t, 'Age'),
                            TextFormField(
                              controller: _ageController,
                              keyboardType: TextInputType.number,
                              style: TextStyle(
                                fontSize: 14,
                                color: t.foreground,
                              ),
                              validator: (val) => val == null || val.isEmpty
                                  ? 'Required'
                                  : null,
                              decoration: const InputDecoration(hintText: '21'),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        flex: 2,
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            _buildFieldLabel(t, 'Move-in Date'),
                            AppGlassControl(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 14,
                                vertical: 12,
                              ),
                              onTap: _selectMoveInDate,
                              child: Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(
                                    DateFormat(
                                      'dd MMM yyyy',
                                    ).format(_selectedMoveInDate),
                                    style: AppTypography.bodySmall(
                                      color: t.foreground,
                                    ).copyWith(fontSize: 13),
                                  ),
                                  Icon(
                                    Icons.calendar_month_rounded,
                                    size: 18,
                                    color: t.fgMuted,
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 14),
                  _buildFieldLabel(t, 'Preferred Sharing'),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: ['1 Sharing', '2 Sharing', '3 Sharing'].map((s) {
                      final isSel = _selectedSharing == s;
                      return AppGlassControl(
                        isPill: true,
                        isSelected: isSel,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 14,
                          vertical: 8,
                        ),
                        onTap: () => setState(() => _selectedSharing = s),
                        child: Text(
                          s,
                          style: AppTypography.bodySmall(
                            color: isSel ? t.foreground : t.fgMuted,
                          ).copyWith(fontWeight: FontWeight.w600),
                        ),
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 14),
                  _buildFieldLabel(t, 'Occupation / College Name'),
                  TextFormField(
                    controller: _occupationController,
                    style: TextStyle(fontSize: 14, color: t.foreground),
                    decoration: const InputDecoration(
                      hintText: 'e.g. CEPT University or TCS Gandhinagar',
                    ),
                  ),
                  const SizedBox(height: 14),
                  _buildFieldLabel(
                    t,
                    'Message for Property Manager (Optional)',
                  ),
                  TextFormField(
                    controller: _messageController,
                    maxLines: 3,
                    style: TextStyle(fontSize: 14, color: t.foreground),
                    decoration: const InputDecoration(
                      hintText:
                          'Any special requirements or dietary preferences?',
                    ),
                  ),
                ],
              ),
            ),
          ),
          AppGlassChromeBar(
            border: Border(top: BorderSide(color: t.hairline)),
            padding: EdgeInsets.fromLTRB(
              20,
              12,
              20,
              MediaQuery.of(context).padding.bottom + 12,
            ),
            child: AppGlassButton(
              label: 'Continue to Confirmation',
              expand: true,
              onPressed: _onContinue,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFieldLabel(AppAppearanceTokens t, String label) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 6),
      child: Text(label, style: AppTypography.monoLabel(color: t.fgMuted)),
    );
  }
}
