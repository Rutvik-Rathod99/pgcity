import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class InAppRatingModal extends StatefulWidget {
  final AppState appState;

  const InAppRatingModal({super.key, required this.appState});

  @override
  State<InAppRatingModal> createState() => _InAppRatingModalState();
}

class _InAppRatingModalState extends State<InAppRatingModal> {
  int _selectedRating = 5;
  final TextEditingController _feedbackController = TextEditingController();
  final Set<String> _selectedTags = {
    '📸 100% Real Photos',
    '🔒 Safe Neighborhood',
  };
  bool _submitted = false;

  final List<String> _availableTags = [
    '📸 100% Real Photos',
    '⚡ Quick Owner Response',
    '🧼 Clean & Hygienic',
    '🔒 Safe Neighborhood',
    '💰 Transparent Pricing',
    '🎓 Near College / Office',
    '📶 Fast WiFi',
    '🍲 Delicious Meals',
  ];

  @override
  void dispose() {
    _feedbackController.dispose();
    super.dispose();
  }

  String _getRatingLabel(int rating) {
    switch (rating) {
      case 1:
        return 'Needs Improvement';
      case 2:
        return 'Fair Experience';
      case 3:
        return 'Good & Helpful';
      case 4:
        return 'Great Experience!';
      case 5:
      default:
        return 'Outstanding & Loved It! ⭐';
    }
  }

  Future<void> _submitRating() async {
    await widget.appState.saveInAppRating(
      rating: _selectedRating,
      feedback: _feedbackController.text.trim(),
      tags: _selectedTags.toList(),
    );
    setState(() => _submitted = true);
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
          children: [
            const AppSheetDragHandle(),
            _submitted ? _buildSuccessView(t) : _buildRatingForm(t),
          ],
        ),
      ),
    );
  }

  Widget _buildRatingForm(AppAppearanceTokens t) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'Rate PGCity Ahmedabad',
              style: AppTypography.titleLarge(color: t.foreground),
            ),
            IconButton(
              icon: Icon(Icons.close_rounded, color: t.fgMuted),
              onPressed: () => Navigator.pop(context),
            ),
          ],
        ),
        const SizedBox(height: 4),
        Text(
          'Your feedback helps us curate the best student & professional living spaces in Ahmedabad.',
          style: AppTypography.bodySmall(color: t.fgMuted),
        ),
        const SizedBox(height: 18),
        Center(
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: List.generate(5, (index) {
                  final starNum = index + 1;
                  final isFilled = starNum <= _selectedRating;
                  return GestureDetector(
                    onTap: () => setState(() => _selectedRating = starNum),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 4),
                      child: AnimatedScale(
                        duration: const Duration(milliseconds: 150),
                        scale: isFilled ? 1.15 : 1.0,
                        child: Icon(
                          isFilled
                              ? Icons.star_rounded
                              : Icons.star_outline_rounded,
                          size: 38,
                          color: isFilled
                              ? const Color(0xFFF59E0B)
                              : t.fgSubtle,
                        ),
                      ),
                    ),
                  );
                }),
              ),
              const SizedBox(height: 8),
              Text(
                _getRatingLabel(_selectedRating),
                style: AppTypography.titleMedium(color: t.palette.text),
              ),
            ],
          ),
        ),
        const SizedBox(height: 18),
        Text(
          'What did you like most?',
          style: AppTypography.titleSmall(color: t.foreground),
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: _availableTags.map((tag) {
            final isSelected = _selectedTags.contains(tag);
            return AppGlassControl(
              isPill: true,
              isSelected: isSelected,
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
              onTap: () {
                setState(() {
                  if (isSelected) {
                    _selectedTags.remove(tag);
                  } else {
                    _selectedTags.add(tag);
                  }
                });
              },
              child: Text(
                tag,
                style: AppTypography.bodySmall(
                  color: isSelected ? t.foreground : t.fgMuted,
                ).copyWith(fontSize: 11, fontWeight: FontWeight.w600),
              ),
            );
          }).toList(),
        ),
        const SizedBox(height: 14),
        TextField(
          controller: _feedbackController,
          maxLines: 3,
          style: TextStyle(color: t.foreground),
          decoration: const InputDecoration(
            hintText: 'Share your experience finding a PG in Ahmedabad...',
          ),
        ),
        const SizedBox(height: 18),
        AppGlassButton(
          label: 'Submit Rating & Review',
          expand: true,
          onPressed: _submitRating,
        ),
      ],
    );
  }

  Widget _buildSuccessView(AppAppearanceTokens t) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        const SizedBox(height: 16),
        Container(
          width: 64,
          height: 64,
          decoration: BoxDecoration(
            color: t.palette.solidBg,
            shape: BoxShape.circle,
          ),
          child: Icon(
            Icons.favorite_rounded,
            color: t.palette.solidText,
            size: 32,
          ),
        ),
        const SizedBox(height: 16),
        Text(
          'Thank You for Rating!',
          style: AppTypography.titleLarge(color: t.foreground),
        ),
        const SizedBox(height: 6),
        Text(
          'Your feedback directly powers our on-ground verification team in Ahmedabad. We appreciate your support!',
          textAlign: TextAlign.center,
          style: AppTypography.bodySmall(color: t.fgMuted),
        ),
        const SizedBox(height: 20),
        AppGlassButton(
          label: 'Close',
          expand: true,
          onPressed: () => Navigator.pop(context),
        ),
        const SizedBox(height: 8),
      ],
    );
  }
}
