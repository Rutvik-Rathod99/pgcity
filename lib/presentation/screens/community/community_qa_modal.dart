import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class CommunityQAModal extends StatefulWidget {
  final AppState appState;
  final String? pgName;

  const CommunityQAModal({super.key, required this.appState, this.pgName});

  @override
  State<CommunityQAModal> createState() => _CommunityQAModalState();
}

class _CommunityQAModalState extends State<CommunityQAModal> {
  final TextEditingController _questionController = TextEditingController();

  final List<Map<String, dynamic>> _qaList = [
    {
      'question':
          'How is the Wi-Fi speed during evening hours and online exams?',
      'asker': 'Priya P. (LD College)',
      'date': '2 days ago',
      'upvotes': 14,
      'answers': [
        {
          'text':
              'We have dual 300 Mbps Airtel Fiber lines with separate mesh routers on each floor. Speed remains 180+ Mbps even in peak hours.',
          'responder': 'Property Warden (Verified Staff)',
          'isStaff': true,
        },
        {
          'text':
              'I study CS and do coding tests; ping is usually under 15ms. Never faced disconnects during submissions.',
          'responder': 'Meera S. (Current Resident, Room 204)',
          'isStaff': false,
        },
      ],
    },
    {
      'question':
          'Are late-night food deliveries like Zomato / Swiggy allowed after gate closing?',
      'asker': 'Rohan M. (Nirma Univ)',
      'date': '5 days ago',
      'upvotes': 9,
      'answers': [
        {
          'text':
              'Yes! Night security guard collects deliveries at the front gate intercom counter up to 2:00 AM.',
          'responder': 'Security Supervisor',
          'isStaff': true,
        },
      ],
    },
    {
      'question': 'Is hot water available 24/7 or only during morning hours?',
      'asker': 'Sneha K. (CEPT Univ)',
      'date': '1 week ago',
      'upvotes': 18,
      'answers': [
        {
          'text':
              'Solar water heating operates 6 AM to 11 AM, and individual instantaneous electric geysers are fitted in every attached bathroom for 24/7 hot water.',
          'responder': 'Property Manager',
          'isStaff': true,
        },
      ],
    },
    {
      'question': 'What is the policy for weekend home visits or staying out?',
      'asker': 'Aarav G.',
      'date': '2 weeks ago',
      'upvotes': 7,
      'answers': [
        {
          'text':
              'Just fill the quick night-out digital log in the PGCity app or inform the warden WhatsApp group by 8 PM.',
          'responder': 'Dev Patel (Senior Resident)',
          'isStaff': false,
        },
      ],
    },
  ];

  @override
  void dispose() {
    _questionController.dispose();
    super.dispose();
  }

  void _submitQuestion() {
    final text = _questionController.text.trim();
    if (text.isEmpty) return;

    setState(() {
      _qaList.insert(0, {
        'question': text,
        'asker': widget.appState.currentUser?.fullName ?? 'Anonymous Student',
        'date': 'Just now',
        'upvotes': 1,
        'answers': [
          {
            'text':
                'Your question has been posted to current residents and property managers. Expect a reply within 2 hours.',
            'responder': 'PGCity Community Bot',
            'isStaff': true,
          },
        ],
      });
      _questionController.clear();
    });

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Question submitted to resident forum!')),
    );
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      maxHeightFraction: 0.85,
      child: Column(
        children: [
          const AppSheetDragHandle(),

          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Expanded(
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          color: t.palette.softBg,
                          border: Border.all(color: t.palette.softBorder),
                          borderRadius: BorderRadius.circular(t.controlRadius),
                        ),
                        child: Icon(
                          Icons.forum_rounded,
                          color: t.palette.text,
                          size: 22,
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'Resident Community Q&A',
                              style: AppTypography.titleLarge(
                                color: t.foreground,
                              ),
                              overflow: TextOverflow.ellipsis,
                            ),
                            Text(
                              widget.pgName != null
                                  ? 'Q&A for ${widget.pgName}'
                                  : 'Verified Tenant Discussions',
                              style: AppTypography.bodySmall(color: t.fgMuted),
                              overflow: TextOverflow.ellipsis,
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  icon: Icon(Icons.close_rounded, color: t.fgMuted),
                  onPressed: () => Navigator.pop(context),
                ),
              ],
            ),
          ),
          Divider(color: t.hairline),

          // Ask Question Input Box
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 4, 16, 8),
            child: Row(
              children: [
                Expanded(
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 14),
                    decoration: BoxDecoration(
                      color: t.surfaceControl,
                      borderRadius: BorderRadius.circular(t.controlRadius),
                      border: Border.all(color: t.borderStrong),
                    ),
                    child: TextField(
                      controller: _questionController,
                      style: TextStyle(fontSize: 12, color: t.foreground),
                      decoration: InputDecoration(
                        hintText: 'Ask residents about Wi-Fi, food, warden...',
                        hintStyle: TextStyle(color: t.fgSubtle, fontSize: 12),
                        border: InputBorder.none,
                        contentPadding: const EdgeInsets.symmetric(
                          vertical: 10,
                        ),
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                AppGlassButton(
                  label: 'Post',
                  isCompact: true,
                  onPressed: _submitQuestion,
                ),
              ],
            ),
          ),

          Expanded(
            child: ListView.builder(
              padding: EdgeInsets.fromLTRB(
                16,
                12,
                16,
                20 + MediaQuery.paddingOf(context).bottom,
              ),
              itemCount: _qaList.length,
              itemBuilder: (context, index) {
                final qa = _qaList[index];
                return AppGlassCard(
                  margin: EdgeInsets.only(bottom: t.gridGap),
                  padding: EdgeInsets.all(t.cardPad),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Question title
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 6,
                              vertical: 2,
                            ),
                            decoration: BoxDecoration(
                              color: t.palette.softBg,
                              border: Border.all(color: t.palette.softBorder),
                              borderRadius: BorderRadius.circular(4),
                            ),
                            child: Text(
                              'Q',
                              style: TextStyle(
                                fontWeight: FontWeight.bold,
                                color: t.palette.text,
                                fontSize: 11,
                              ),
                            ),
                          ),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Text(
                              qa['question'],
                              style: TextStyle(
                                fontSize: 13,
                                fontWeight: FontWeight.w700,
                                color: t.foreground,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'Asked by ${qa['asker']} · ${qa['date']}',
                        style: TextStyle(fontSize: 10, color: t.fgSubtle),
                      ),
                      const SizedBox(height: 10),
                      Divider(color: t.hairline),

                      // Answers
                      for (final ans in (qa['answers'] as List))
                        Padding(
                          padding: const EdgeInsets.only(top: 8),
                          child: Container(
                            padding: const EdgeInsets.all(10),
                            decoration: BoxDecoration(
                              color: t.surfaceSubtle,
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(color: t.hairline),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  children: [
                                    Icon(
                                      ans['isStaff']
                                          ? Icons.verified_user_rounded
                                          : Icons.person_pin_rounded,
                                      size: 14,
                                      color: ans['isStaff']
                                          ? t.success.fg
                                          : t.palette.text,
                                    ),
                                    const SizedBox(width: 6),
                                    Expanded(
                                      child: Text(
                                        ans['responder'],
                                        style: TextStyle(
                                          fontSize: 11,
                                          fontWeight: FontWeight.w700,
                                          color: ans['isStaff']
                                              ? t.success.fg
                                              : t.foreground,
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  ans['text'],
                                  style: TextStyle(
                                    fontSize: 12,
                                    color: t.fgMuted,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                    ],
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
