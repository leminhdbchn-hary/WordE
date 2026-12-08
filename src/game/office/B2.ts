import type { OfficeGroup } from './types'

// B2: thương lượng, xử lý bất đồng, trình bày số liệu, phản hồi có tính xây dựng.
export const B2: OfficeGroup[] = [
  { topic: 'Thương lượng thời hạn', can: 'Thương lượng thời hạn và đặt điều kiện', lines: [
    ['Khách muốn giao thứ Sáu. Bạn có thể giao phần cốt lõi trước, phần còn lại thứ Hai.', 'We can deliver the essentials by Friday and the rest on Monday.', 'Chúng tôi có thể giao phần thiết yếu trước cuối thứ Sáu và phần còn lại vào thứ Hai.', 'We absolutely need everything by Friday.', "Friday is impossible. Take it or leave it."],
    ['Bạn cần biết vì sao ngày bàn giao cố định.', 'What makes that delivery date non-negotiable?', 'Điều gì khiến ngày bàn giao đó không thể thay đổi?', "The date can't change. That's final.", 'Why are you being so inflexible?'],
    ['“Can we skip a round of testing?” Bạn muốn nêu rủi ro về chất lượng.', 'Cutting testing time could leave defects undetected.', 'Rút ngắn thời gian kiểm thử có thể khiến lỗi không được phát hiện.', 'Can we skip a round of testing?', "That's a reckless idea."],
    ['Bạn chấp nhận gia hạn với điều kiện được cập nhật hằng ngày.', 'We can extend the deadline provided we get daily updates.', 'Chúng tôi có thể gia hạn với điều kiện nhận được cập nhật hằng ngày.', 'Could you give us one more week?', "Fine, but don't make us chase you."],
  ] },
  { topic: 'Xử lý bất đồng', can: 'Phản đối khéo và đưa cuộc thảo luận về mục tiêu', lines: [
    ['Bạn đồng ý với mục tiêu nhưng phản đối cách triển khai.', 'I support the goal, but I have reservations about the approach.', 'Tôi ủng hộ mục tiêu nhưng còn băn khoăn về cách làm.', 'So, are you on board with the plan?', 'The goal is fine. Your plan is not.'],
    ['Bạn đề nghị hai nhóm thử cả hai phương án trên quy mô nhỏ.', 'Could we pilot both options before choosing one?', 'Ta thử nghiệm nhỏ cả hai phương án rồi mới chọn được không?', "We can't agree on which option is better.", 'Just pick one and move on.'],
    ['“Sales should double next quarter.” Bạn muốn biết dự báo dựa trên cơ sở nào.', 'What assumptions is that forecast based on?', 'Dự báo đó dựa trên những giả định nào?', 'Sales should double next quarter.', "That's wishful thinking."],
    ['Tranh luận đang đi xa chủ đề. Bạn muốn trở lại quyết định hôm nay.', "Let's return to the decision we need to make today.", 'Ta quay lại quyết định cần đưa ra hôm nay nhé.', '... and that reminds me of the problems we had in 2019.', "We're wasting time."],
  ] },
  { topic: 'Trao đổi với khách hàng', can: 'Quản lý yêu cầu thay đổi và đưa giải pháp tạm', lines: [
    ['Khách yêu cầu tính năng mới. Bạn cần đánh giá tác động trước khi cam kết.', 'Let us assess the impact before we commit to the change.', 'Hãy để chúng tôi đánh giá tác động trước khi cam kết thay đổi.', 'Can you add a chat feature to the app?', "That's not in the contract."],
    ['Bạn muốn xác nhận tiêu chí nghiệm thu bằng văn bản.', 'Could we confirm the acceptance criteria in writing?', 'Ta xác nhận các tiêu chí nghiệm thu bằng văn bản được không?', "We'll accept the system when it works properly.", "'Works properly' means nothing."],
    ['Bạn muốn tìm hiểu bước nào gây bất tiện nhất cho khách.', 'Which step causes your team the most difficulty?', 'Bước nào gây khó khăn nhất cho đội của anh chị?', 'Our staff find the new process confusing.', 'Maybe your staff need training.'],
    ['Bạn đưa ra giải pháp tạm trong lúc sửa lỗi.', 'As a workaround, you can export the report manually.', 'Trong lúc chờ sửa lỗi, anh chị có thể xuất báo cáo thủ công.', "The automatic report still isn't working.", "We're on it. Be patient."],
  ] },
  { topic: 'Đánh giá công việc', can: 'Đưa và nhận phản hồi cụ thể, mang tính xây dựng', lines: [
    ['Bạn góp ý cụ thể rằng bàn giao thiếu người phụ trách.', "The handover lists the tasks but doesn't say who owns them.", 'Bản bàn giao liệt kê các việc nhưng chưa ghi ai phụ trách.', 'Any feedback on my handover document?', "It's incomplete, as usual."],
    ['Bạn muốn đồng nghiệp tự đánh giá điều đã làm tốt.', 'Which part of the project do you think went particularly well?', 'Bạn thấy phần nào của dự án diễn ra đặc biệt tốt?', "So that's my summary of the project.", 'Did anything actually go well?'],
    ['Bạn đề xuất theo dõi kết quả sau hai tuần.', "Shall we check back in two weeks to see what's changed?", 'Ta xem lại sau hai tuần để biết có gì thay đổi nhé?', "OK, I'll try the new approach.", "We'll see if you really change."],
    ['Bạn xin một ví dụ cụ thể cho nhận xét vừa nhận.', 'Could you point to a specific instance so I can improve?', 'Bạn nêu một trường hợp cụ thể để tôi cải thiện được không?', 'Your emails can sometimes come across as rude.', "That's not true at all."],
  ] },
  { topic: 'Điều phối nguồn lực', can: 'Đề xuất phân bổ người và ngân sách', lines: [
    ['Nhóm chỉ đủ người cho một trong hai dự án. Bạn xin quyết định ưu tiên.', 'Given our capacity, which project should take priority?', 'Với năng lực hiện có, dự án nào nên được ưu tiên?', 'We need both projects finished this month.', "We can't do both. You choose."],
    ['Bạn muốn chuyển một phần khối lượng công việc sang nhóm khác.', 'Could the support team take on some of the backlog?', 'Nhóm hỗ trợ có thể đảm nhận một phần việc tồn đọng không?', 'We have over three hundred open tickets.', 'Support should do more work.'],
    ['Bạn báo việc tuyển thêm người cần được duyệt ngân sách.', 'Adding another role would require budget approval.', 'Bổ sung một vị trí cần được duyệt ngân sách.', 'Why not just hire another developer?', 'Hiring costs money, you know.'],
    ['Bạn đề xuất chia ca để duy trì dịch vụ.', 'Staggering our shifts would allow us to maintain coverage.', 'Bố trí các ca lệch nhau giúp chúng ta luôn có người trực.', 'Nobody answers the phone at lunchtime.', 'Then people should skip lunch.'],
  ] },
  { topic: 'Trình bày số liệu', can: 'Mô tả xu hướng và giải thích biểu đồ', lines: [
    ['Bạn nói doanh thu tăng đều trong năm.', 'Revenue rose steadily throughout the year.', 'Doanh thu tăng đều trong suốt năm.', 'What does this line on the chart show?', 'Revenue went up. Simple.'],
    ['Bạn nói chi phí giảm mạnh trong quý ba.', 'Costs fell sharply in the third quarter.', 'Chi phí giảm mạnh trong quý ba.', 'And what happened to costs?', 'Costs dropped. Good for us.'],
    ['Bạn giải thích nguyên nhân là chiến dịch quảng cáo.', 'This was largely due to the new advertising campaign.', 'Điều này phần lớn là nhờ chiến dịch quảng cáo mới.', 'Why did sales jump in June?', 'Marketing got lucky.'],
    ['Bạn lưu ý số liệu tháng mười hai chưa đầy đủ.', 'Please note that the December figures are still provisional.', 'Xin lưu ý số liệu tháng mười hai vẫn là tạm tính.', 'December looks very low. Is that right?', "December isn't finished. Ignore it."],
  ] },
  { topic: 'Đàm phán giá', can: 'Đưa đề nghị, nhượng bộ có điều kiện và chốt thỏa thuận', lines: [
    ['Bạn nói giá đưa ra cao hơn ngân sách.', "That's a little above our budget.", 'Mức đó cao hơn ngân sách của chúng tôi một chút.', 'Our price is twelve thousand dollars.', 'Way too expensive.'],
    ['Bạn đề nghị giảm giá nếu ký hợp đồng hai năm.', 'If we sign for two years, could you lower the price?', 'Nếu chúng tôi ký hai năm, anh chị có thể giảm giá không?', "We don't usually offer discounts.", 'Give us a discount or we walk.'],
    ['Bạn hỏi mức giá thấp nhất họ có thể đưa.', "What's the best price you can offer?", 'Mức giá tốt nhất anh chị có thể đưa ra là bao nhiêu?', 'We might have some flexibility on price.', 'Just tell me your lowest price.'],
    ['Bạn chốt thỏa thuận và đề nghị gửi văn bản.', "I think we have a deal. I'll send you the terms in writing.", 'Tôi nghĩ chúng ta đã thống nhất. Tôi sẽ gửi điều khoản bằng văn bản.', 'OK, ten thousand, and free installation.', 'Fine. Deal.'],
  ] },
  { topic: 'Quản lý rủi ro dự án', can: 'Nêu rủi ro, khả năng xảy ra và phương án dự phòng', lines: [
    ['Bạn nêu rủi ro nhà cung cấp giao trễ.', "There's a risk that the supplier will deliver late.", 'Có rủi ro nhà cung cấp giao hàng trễ.', 'What could stop us from launching on time?', 'The supplier is unreliable.'],
    ['Bạn đánh giá khả năng xảy ra là thấp.', "It's fairly unlikely, but it would have a big impact.", 'Khả năng xảy ra khá thấp, nhưng nếu xảy ra thì ảnh hưởng lớn.', 'How likely is that to happen?', 'Who knows?'],
    ['Bạn đề xuất phương án dự phòng.', 'As a backup, we could use a second supplier.', 'Để dự phòng, ta có thể dùng nhà cung cấp thứ hai.', 'What would we do if it happened?', 'We would be in trouble.'],
    ['Bạn đề nghị theo dõi rủi ro hằng tuần.', 'I suggest we review the risk list every week.', 'Tôi đề xuất xem lại danh sách rủi ro hằng tuần.', 'How do we make sure nothing surprises us?', "Just be careful."],
  ] },
  { topic: 'Phỏng vấn ứng viên', can: 'Đặt câu hỏi phỏng vấn theo hành vi', lines: [
    ['Bạn mời ứng viên kể về một dự án khó.', 'Could you tell me about a challenging project you worked on?', 'Bạn có thể kể về một dự án khó mà bạn từng làm không?', "I've worked in project management for five years.", 'Prove you can handle hard work.'],
    ['Bạn hỏi ứng viên đã xử lý xung đột thế nào.', 'How did you handle disagreements within your team?', 'Bạn đã xử lý bất đồng trong nhóm như thế nào?', "Our team didn't always agree on priorities.", "So you couldn't control your team?"],
    ['Bạn hỏi ứng viên học được gì từ thất bại.', 'What did you learn from that experience?', 'Bạn đã học được gì từ trải nghiệm đó?', 'In the end, the project was cancelled.', 'So it failed.'],
    ['Bạn cho biết thời gian phản hồi kết quả.', "We'll get back to you by the end of next week.", 'Chúng tôi sẽ phản hồi bạn trước cuối tuần sau.', 'When can I expect to hear from you?', "We'll call you if we want you."],
  ] },
  { topic: 'Làm việc đa văn hóa', can: 'Điều chỉnh cách giao tiếp với đối tác nước ngoài', lines: [
    ['Bạn hỏi đối tác thích trao đổi qua kênh nào.', 'How do you prefer to communicate, by email or by phone?', 'Anh chị thích trao đổi qua email hay điện thoại?', "We'll be working together closely this year.", "We'll just use email."],
    ['Bạn kiểm tra xem đối tác đã hiểu đúng ý chưa.', 'Just to make sure we’re on the same page, could you summarise the next steps?', 'Để chắc ta hiểu giống nhau, anh chị tóm tắt các bước tiếp theo được không?', 'Yes, yes, I understand.', "You didn't really understand, did you?"],
    ['Bạn nhẹ nhàng nhắc rằng tiến độ đang chậm.', 'I wonder if we might be falling a little behind schedule.', 'Tôi băn khoăn không biết chúng ta có đang hơi chậm tiến độ không.', 'Everything is going fine on our side.', "You're late. Again."],
    ['Bạn cảm ơn đối tác đã kiên nhẫn qua múi giờ khác nhau.', 'Thank you for being so flexible with the time difference.', 'Cảm ơn anh chị đã linh hoạt với chênh lệch múi giờ.', "No problem, I can join the call at 9 p.m. my time.", 'Good, 9 p.m. it is.'],
  ] },
  { topic: 'Email nhắc thanh toán', can: 'Viết email trang trọng nhắc thanh toán quá hạn', lines: [
    ['Bạn nhắc lịch sự rằng hóa đơn đã quá hạn.', 'This is a reminder that invoice 405 is now overdue.', 'Xin nhắc rằng hóa đơn số 405 hiện đã quá hạn.', "Hi, any news from your side?", "You still haven't paid us."],
    ['Bạn đề nghị khách xác nhận ngày thanh toán.', 'Could you let us know when we can expect payment?', 'Anh chị cho biết khi nào chúng tôi có thể nhận thanh toán được không?', "We're checking the invoice internally.", 'Pay by Friday.'],
    ['Bạn nói có thể đã có nhầm lẫn và mời liên hệ.', 'If payment has already been made, please disregard this message.', 'Nếu anh chị đã thanh toán, vui lòng bỏ qua thư này.', 'Our finance team says the invoice was paid yesterday.', 'Check your records properly.'],
    ['Bạn nói sẽ phải tính phí trả chậm.', 'Please note that a late fee may apply after thirty days.', 'Xin lưu ý có thể áp dụng phí trả chậm sau ba mươi ngày.', 'What happens if we pay next month?', "You'll pay more. Your choice."],
  ] },
  { topic: 'Trình bày đề xuất ngân sách', can: 'Thuyết phục bằng chi phí, lợi ích và thời gian hoàn vốn', lines: [
    ['Bạn nói khoản đầu tư sẽ hoàn vốn sau mười tám tháng.', 'The investment should pay for itself within eighteen months.', 'Khoản đầu tư này sẽ hoàn vốn trong vòng mười tám tháng.', 'When would we see a return on this?', 'Soon enough. Trust me.'],
    ['Bạn so sánh chi phí giữ nguyên hệ thống cũ.', 'Keeping the old system would actually cost us more in the long run.', 'Giữ hệ thống cũ thực ra sẽ tốn kém hơn về lâu dài.', 'Why not just keep what we have?', 'The old system is junk.'],
    ['Bạn đề xuất chia khoản chi thành hai giai đoạn.', 'We could split the spending into two phases.', 'Ta có thể chia khoản chi thành hai giai đoạn.', 'That number is too high for one year.', 'Then find more money.'],
    ['Bạn mời ban lãnh đạo đặt câu hỏi về con số.', "I'm happy to go through any of the figures in more detail.", 'Tôi sẵn lòng giải thích chi tiết hơn bất kỳ con số nào.', "We have a few questions about your numbers.", 'The numbers are correct.'],
  ] },
  { topic: 'Từ chối khéo', can: 'Từ chối yêu cầu mà vẫn giữ quan hệ tốt', lines: [
    ['Bạn từ chối nhận thêm việc vì đã quá tải.', "I'd like to help, but I'm fully booked this week.", 'Tôi muốn giúp lắm, nhưng tuần này tôi kín lịch rồi.', 'Could you take over the training session on Thursday?', "No. I'm too busy."],
    ['Bạn đề xuất người khác phù hợp hơn.', 'Hoa might be a better fit for this—she knows the client well.', 'Hoa có thể phù hợp hơn, chị ấy hiểu khách hàng này rõ.', 'Can you lead the meeting with the new client?', 'Ask someone else.'],
    ['Bạn từ chối mức giảm giá khách yêu cầu.', "Unfortunately, we're not in a position to offer that discount.", 'Rất tiếc, chúng tôi không thể đưa ra mức giảm giá đó.', 'We expect a twenty percent discount.', 'Twenty percent? No way.'],
    ['Bạn hẹn xem xét lại vào dịp khác.', "Let's revisit this next quarter when things are quieter.", 'Ta xem lại việc này vào quý sau khi bớt bận nhé.', 'So, can we start the new project now?', 'Not now. Maybe never.'],
  ] },
  { topic: 'Kèm cặp nhân viên mới', can: 'Hướng dẫn, khích lệ và giao việc cho nhân viên mới', lines: [
    ['Bạn hỏi nhân viên mới đang gặp khó ở đâu.', 'How are you finding things so far? Anything unclear?', 'Đến giờ bạn thấy thế nào? Có gì chưa rõ không?', "It's been a busy first week.", 'You look lost.'],
    ['Bạn khuyến khích họ đặt câu hỏi.', "There's no such thing as a silly question here.", 'Ở đây không có câu hỏi nào là ngớ ngẩn cả.', "Sorry, I have so many questions.", 'Try to ask fewer questions.'],
    ['Bạn giao một việc nhỏ để bắt đầu.', 'Why don’t you start by updating the customer list?', 'Bạn bắt đầu bằng việc cập nhật danh sách khách hàng nhé?', "What should I work on first?", 'Do the customer list. Today.'],
    ['Bạn khen tiến bộ của họ.', "You've made great progress in your first month.", 'Bạn đã tiến bộ rất nhiều trong tháng đầu tiên.', "Do you think I'm doing OK?", 'Not bad, for a beginner.'],
  ] },
  { topic: 'Góp ý với cấp trên', can: 'Nêu vấn đề với cấp trên một cách tôn trọng', lines: [
    ['Bạn xin vài phút để nói chuyện riêng.', 'Do you have a few minutes to talk about the workload?', 'Anh chị có vài phút để nói về khối lượng công việc không?', 'Hi, what can I do for you?', 'We need to talk. Now.'],
    ['Bạn nêu việc thay đổi ưu tiên liên tục gây khó khăn.', 'The frequent changes in priorities are making it hard to plan.', 'Việc thay đổi ưu tiên liên tục khiến chúng tôi khó lập kế hoạch.', "Is something bothering the team?", 'You keep changing your mind.'],
    ['Bạn đề xuất họp ưu tiên mỗi thứ Hai.', 'Would it help to agree on priorities every Monday?', 'Thống nhất ưu tiên vào mỗi thứ Hai có giúp được không?', 'What do you suggest?', 'Decide once and stick to it.'],
    ['Bạn cảm ơn cấp trên đã lắng nghe.', 'Thanks for being open to this.', 'Cảm ơn anh chị đã cởi mở lắng nghe.', "OK, let's try your idea next week.", 'About time.'],
  ] },
]
