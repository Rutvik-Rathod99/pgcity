import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/data/models/user_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class EditProfileSheet extends StatefulWidget {
  final AppState appState;

  const EditProfileSheet({super.key, required this.appState});

  @override
  State<EditProfileSheet> createState() => _EditProfileSheetState();
}

class _EditProfileSheetState extends State<EditProfileSheet> {
  final _formKey = GlobalKey<FormState>();
  late TextEditingController _nameController;
  late TextEditingController _phoneController;
  late TextEditingController _emailController;
  late TextEditingController _ageController;
  late TextEditingController _occupationController;
  late TextEditingController _cityController;
  late TextEditingController _emergencyController;
  late String _gender;

  @override
  void initState() {
    super.initState();
    final user = widget.appState.currentUser;
    _nameController = TextEditingController(text: user?.fullName ?? '');
    _phoneController = TextEditingController(text: user?.mobileNumber ?? '');
    _emailController = TextEditingController(text: user?.email ?? '');
    _ageController = TextEditingController(
      text: user != null ? '${user.age}' : '21',
    );
    _occupationController = TextEditingController(text: user?.occupation ?? '');
    _cityController = TextEditingController(
      text: user?.currentCity ?? 'Ahmedabad',
    );
    _emergencyController = TextEditingController(
      text: user?.emergencyContact ?? '',
    );
    _gender = user != null ? user.gender.label : 'Male';
  }

  @override
  void dispose() {
    _nameController.dispose();
    _phoneController.dispose();
    _emailController.dispose();
    _ageController.dispose();
    _occupationController.dispose();
    _cityController.dispose();
    _emergencyController.dispose();
    super.dispose();
  }

  void _save() {
    if (!_formKey.currentState!.validate()) return;

    final t = context.tokens;
    final cur = widget.appState.currentUser;
    final updated = UserModel(
      id: cur?.id ?? 'usr_${DateTime.now().millisecondsSinceEpoch}',
      fullName: _nameController.text.trim(),
      mobileNumber: _phoneController.text.trim(),
      email: _emailController.text.trim(),
      gender: _gender == 'Female'
          ? UserGender.female
          : (_gender == 'Other' ? UserGender.other : UserGender.male),
      age: int.tryParse(_ageController.text) ?? 21,
      occupation: _occupationController.text.trim(),
      currentCity: _cityController.text.trim(),
      emergencyContact: _emergencyController.text.trim(),
      isVerified: cur?.isVerified ?? true,
      createdAt: cur?.createdAt ?? DateTime.now(),
    );

    widget.appState.saveUserProfile(updated);
    Navigator.pop(context);
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: const Text('Profile updated successfully'),
        backgroundColor: t.palette.solidBg,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      maxHeightFraction: 0.88,
      padding: EdgeInsets.zero,
      child: Column(
        children: [
          const AppSheetDragHandle(),
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 2, 10, 10),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Edit Profile',
                  style: AppTypography.titleLarge(color: t.foreground),
                ),
                IconButton(
                  icon: Icon(Icons.close_rounded, size: 20, color: t.fgMuted),
                  onPressed: () => Navigator.pop(context),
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
                  _buildLabel(t, 'Full Name'),
                  TextFormField(
                    controller: _nameController,
                    style: TextStyle(color: t.foreground),
                    validator: (val) =>
                        val == null || val.isEmpty ? 'Required' : null,
                    decoration: const InputDecoration(hintText: 'Full Name'),
                  ),
                  const SizedBox(height: 14),
                  _buildLabel(t, 'Phone Number'),
                  TextFormField(
                    controller: _phoneController,
                    style: TextStyle(color: t.foreground),
                    validator: (val) =>
                        val == null || val.isEmpty ? 'Required' : null,
                    decoration: const InputDecoration(
                      hintText: '+91 XXXXX XXXXX',
                    ),
                  ),
                  const SizedBox(height: 14),
                  _buildLabel(t, 'Email Address'),
                  TextFormField(
                    controller: _emailController,
                    style: TextStyle(color: t.foreground),
                    validator: (val) =>
                        val == null || val.isEmpty ? 'Required' : null,
                    decoration: const InputDecoration(hintText: 'Email'),
                  ),
                  const SizedBox(height: 14),
                  _buildLabel(t, 'Gender'),
                  Row(
                    children: ['Male', 'Female', 'Other'].map((g) {
                      final active = _gender == g;
                      return Padding(
                        padding: const EdgeInsets.only(right: 8),
                        child: AppGlassControl(
                          isPill: true,
                          isSelected: active,
                          padding: const EdgeInsets.symmetric(
                            horizontal: 14,
                            vertical: 8,
                          ),
                          onTap: () => setState(() => _gender = g),
                          child: Text(
                            g,
                            style: AppTypography.bodySmall(
                              color: active ? t.foreground : t.fgMuted,
                            ).copyWith(fontWeight: FontWeight.w600),
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 14),
                  _buildLabel(t, 'Occupation / College'),
                  TextFormField(
                    controller: _occupationController,
                    style: TextStyle(color: t.foreground),
                    decoration: const InputDecoration(
                      hintText: 'College or Company name',
                    ),
                  ),
                  const SizedBox(height: 14),
                  _buildLabel(t, 'Current City'),
                  TextFormField(
                    controller: _cityController,
                    style: TextStyle(color: t.foreground),
                    decoration: const InputDecoration(hintText: 'City'),
                  ),
                  const SizedBox(height: 14),
                  _buildLabel(t, 'Emergency Contact (Optional)'),
                  TextFormField(
                    controller: _emergencyController,
                    style: TextStyle(color: t.foreground),
                    decoration: const InputDecoration(
                      hintText: 'Parent or Guardian Number',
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
              label: 'Save Profile Changes',
              expand: true,
              onPressed: _save,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildLabel(AppAppearanceTokens t, String label) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 6),
      child: Text(label, style: AppTypography.monoLabel(color: t.fgMuted)),
    );
  }
}
