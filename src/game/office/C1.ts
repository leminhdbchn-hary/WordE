import type { OfficeGroup } from './types'

// C1: lập luận tinh tế, ngôn ngữ ngoại giao, lãnh đạo và điều phối.
export const C1: OfficeGroup[] = [
  { topic: 'Đàm phán hợp đồng', can: 'Đàm phán điều khoản với ngôn ngữ ngoại giao', lines: [
    ['Đối tác muốn giảm giá. Bạn đề xuất đổi chiết khấu lấy cam kết sản lượng.', 'We could revisit pricing in return for a firm volume commitment.', 'Chúng tôi có thể xem lại giá nếu có cam kết chắc chắn về sản lượng.', 'Your pricing is simply not competitive.', 'Buy more and we might talk.'],
    ['Bạn muốn tách thỏa thuận nguyên tắc khỏi phê duyệt chính thức.', "We're aligned in principle, subject to formal sign-off.", 'Về nguyên tắc hai bên đã thống nhất, còn chờ phê duyệt chính thức.', 'So, do we have a deal?', "Yes, but it's not official."],
    ['Bạn muốn làm rõ cách xử lý chi phí nếu phạm vi thay đổi.', 'How would additional costs be allocated if the scope changed?', 'Nếu phạm vi thay đổi thì chi phí phát sinh sẽ được phân bổ thế nào?', 'The scope is fixed for now.', 'Who pays if you change your mind?'],
    ['“Can we remove this clause today?” Bạn muốn giữ điều khoản trong khi chờ tư vấn.', "Pending further advice, we'd prefer to retain the existing clause.", 'Trong khi chờ tư vấn thêm, chúng tôi muốn giữ điều khoản hiện tại.', 'Can we remove this clause today?', "No, the clause stays."],
  ] },
  { topic: 'Báo cáo điều hành', can: 'Trình bày hàm ý, giới hạn của số liệu cho lãnh đạo', lines: [
    ['“So the campaign caused the increase?” Bạn chỉ có bằng chứng về tương quan.', "The figures suggest a link, but they don't establish causation.", 'Số liệu gợi ý một mối liên hệ nhưng chưa chứng minh quan hệ nhân quả.', 'So the campaign caused the increase?', "You're jumping to conclusions."],
    ['Bạn đề nghị lãnh đạo quyết định mức rủi ro có thể chấp nhận.', "We need direction on the level of risk we're prepared to tolerate.", 'Chúng tôi cần định hướng về mức rủi ro có thể chấp nhận.', 'What exactly do you need from the board?', 'Just tell us how much risk is OK.'],
    ['Bạn muốn trình bày hệ quả nếu ban lãnh đạo hoãn quyết định.', 'Deferring the decision would narrow our options next quarter.', 'Hoãn quyết định sẽ thu hẹp lựa chọn của chúng ta trong quý tới.', "Can't this wait until the next board meeting?", 'Waiting is a mistake.'],
    ['Bạn nhấn mạnh rằng ước tính dựa trên giả định nhu cầu ổn định.', 'Our estimate is contingent on demand remaining stable.', 'Ước tính của chúng tôi phụ thuộc vào việc nhu cầu duy trì ổn định.', 'How confident are you in this estimate?', "It's a guess, really."],
  ] },
  { topic: 'Trung gian giải quyết bất đồng', can: 'Điều phối khi các bên bất đồng gay gắt', lines: [
    ['Hai nhóm tranh cãi về giải pháp. Bạn muốn tìm lợi ích chung trước.', 'Before discussing solutions, could we identify our shared interests?', 'Trước khi bàn giải pháp, ta xác định các lợi ích chung được không?', "Our solution is clearly better than theirs.", 'Stop arguing, both of you.'],
    ['Bạn muốn ghi nhận mối lo mà chưa đồng ý với kết luận.', 'I recognise the concern, though I draw a different conclusion.', 'Tôi ghi nhận mối lo đó, dù tôi đi đến kết luận khác.', "This plan will hurt our customers, and you know it.", "You're overreacting."],
    ['Bạn muốn làm rõ ai có quyền quyết định khi hai bên bế tắc.', 'Who has the mandate to resolve this if we reach an impasse?', 'Nếu hai bên bế tắc thì ai có thẩm quyền giải quyết?', "We're never going to agree on this.", 'Then someone has to overrule you.'],
    ['Bạn muốn ghi nhận ý kiến thiểu số trong biên bản.', 'Could the minutes reflect the dissenting view as well?', 'Biên bản có thể ghi nhận cả ý kiến không đồng tình không?', "So it's decided. Let's write it up.", "Write down that we disagreed."],
  ] },
  { topic: 'Quản trị thay đổi', can: 'Dẫn dắt thay đổi và thu hút người chịu ảnh hưởng', lines: [
    ['Bạn muốn mời nhân viên nêu các hệ quả chưa lường tới của chính sách.', 'What unintended consequences might this policy have for your teams?', 'Chính sách này có thể gây ra hệ quả ngoài dự kiến nào cho các nhóm?', "That's an overview of the new policy.", 'Any complaints?'],
    ['Bạn muốn thử chính sách tại một đơn vị trước khi nhân rộng.', 'A limited rollout would let us test the assumptions before scaling up.', 'Triển khai giới hạn giúp ta kiểm nghiệm các giả định trước khi nhân rộng.', "Let's launch it company-wide next month.", "That's far too risky."],
    ['Bạn muốn bảo đảm nhóm chịu ảnh hưởng có tiếng nói trong quyết định.', 'Those most affected should have a say in how the change is implemented.', 'Những người chịu ảnh hưởng nhiều nhất nên được góp ý về cách thực hiện thay đổi.', "Management has already decided how to implement it.", 'Nobody asked the staff.'],
    ['Bạn cam kết xem lại quyết định nếu có bằng chứng mới.', "We're prepared to revisit the decision should new evidence emerge.", 'Chúng tôi sẵn sàng xem lại quyết định nếu xuất hiện bằng chứng mới.', 'Is this decision final?', 'Yes. Deal with it.'],
  ] },
  { topic: 'Xử lý sự cố', can: 'Báo cáo sự cố minh bạch và nhận trách nhiệm', lines: [
    ['Ban điều hành hỏi nguyên nhân. Bạn muốn tách sự thật đã xác minh khỏi suy đoán.', "Let's distinguish what we've verified from what remains speculative.", 'Hãy phân biệt những gì đã xác minh với những gì còn là suy đoán.', 'What caused the outage?', 'We have no idea yet.'],
    ['Bạn muốn nhận trách nhiệm về việc thông báo chậm.', 'I take responsibility for the delay in escalating the issue.', 'Tôi chịu trách nhiệm về việc chậm báo cáo sự việc lên cấp có thẩm quyền.', "Why weren't we informed sooner?", 'Nobody told me it was serious.'],
    ['Bạn hẹn cung cấp bản cập nhật dù điều tra chưa kết thúc.', "We'll issue an interim update even if the investigation is still ongoing.", 'Chúng tôi sẽ cập nhật sơ bộ ngay cả khi việc điều tra chưa kết thúc.', 'When will customers hear from us?', 'When we know something.'],
    ['Bạn muốn cuộc họp tập trung phòng ngừa thay vì tìm người có lỗi.', 'Our priority is preventing a recurrence rather than assigning blame.', 'Ưu tiên của chúng ta là ngăn sự việc tái diễn thay vì quy trách nhiệm cá nhân.', 'So whose fault was it?', 'It was the night team.'],
  ] },
  { topic: 'Thuyết phục ban lãnh đạo', can: 'Lập luận chặt chẽ và lường trước phản biện', lines: [
    ['Bạn mở đầu bằng vấn đề chiến lược thay vì giải pháp.', "Before I present the proposal, let me outline the problem it's designed to solve.", 'Trước khi trình bày đề xuất, cho tôi phác thảo vấn đề mà nó nhằm giải quyết.', "You have ten minutes. Go ahead.", "Here's my plan. You'll like it."],
    ['Bạn chủ động nêu phản biện có thể có.', 'You may well ask why we can’t achieve this with existing resources.', 'Hẳn quý vị sẽ hỏi vì sao ta không làm được việc này với nguồn lực hiện có.', 'And what will the sceptics say?', 'Some of you will complain about the cost.'],
    ['Bạn thừa nhận điểm yếu của đề xuất.', 'Admittedly, the timeline is ambitious, but it is achievable.', 'Phải thừa nhận rằng tiến độ khá tham vọng, nhưng vẫn khả thi.', "Isn't the timeline unrealistic?", "The timeline is fine."],
    ['Bạn kết thúc bằng lời kêu gọi quyết định cụ thể.', "What I'm asking for today is approval to proceed with phase one.", 'Điều tôi đề nghị hôm nay là được phê duyệt triển khai giai đoạn một.', 'So what exactly do you want from us?', 'Just approve it.'],
  ] },
  { topic: 'Chiến lược thị trường', can: 'Phân tích thị trường và lập luận cho một hướng đi', lines: [
    ['Bạn nói thị trường trong nước đã bão hòa.', 'The domestic market has reached saturation point.', 'Thị trường trong nước đã đạt điểm bão hòa.', 'Why look abroad at all?', "There's nothing left to sell here."],
    ['Bạn đề xuất thâm nhập thị trường mới qua đối tác.', 'Partnering with a local distributor would lower our entry barriers.', 'Hợp tác với một nhà phân phối địa phương sẽ giảm rào cản gia nhập.', 'How would we enter the Thai market?', 'Find someone there to sell it.'],
    ['Bạn cảnh báo rủi ro về thương hiệu.', 'We should be wary of diluting the brand in pursuit of volume.', 'Chúng ta cần thận trọng để không làm loãng thương hiệu vì chạy theo sản lượng.', 'Why not launch a cheaper product line?', 'Cheap products look bad.'],
    ['Bạn đề nghị thử nghiệm trước khi cam kết lớn.', 'A small-scale market test would give us data before we commit significant capital.', 'Một thử nghiệm thị trường quy mô nhỏ sẽ cho ta dữ liệu trước khi cam kết vốn lớn.', "Let's invest five million next year.", 'Too much, too soon.'],
  ] },
  { topic: 'Trả lời báo chí', can: 'Trả lời câu hỏi khó của báo chí một cách thận trọng', lines: [
    ['Bạn tránh suy đoán khi chưa có thông tin.', "I'm not in a position to speculate at this stage.", 'Ở thời điểm này tôi không thể đưa ra suy đoán.', 'Will there be job losses?', 'No comment.'],
    ['Bạn nhấn mạnh thông điệp chính.', 'What I can say is that customer safety remains our top priority.', 'Điều tôi có thể nói là an toàn của khách hàng vẫn là ưu tiên hàng đầu.', 'Are your products safe?', 'Of course they are.'],
    ['Bạn hứa cung cấp thông tin khi có.', "We'll share further details as soon as they're confirmed.", 'Chúng tôi sẽ chia sẻ thêm chi tiết ngay khi được xác nhận.', 'When will we know more?', "When we're ready."],
    ['Bạn bác bỏ thông tin sai một cách điềm tĩnh.', "I'd like to correct that: the figure was two percent, not twenty.", 'Tôi xin đính chính: con số là hai phần trăm, không phải hai mươi.', 'Reports say sales fell by twenty percent.', "That's completely false."],
  ] },
  { topic: 'Chủ trì cuộc họp khó', can: 'Giữ cuộc họp đúng hướng và cân bằng tiếng nói', lines: [
    ['Bạn nhắc khéo người nói quá dài.', "Thanks, Nam. In the interest of time, let's hear from others too.", 'Cảm ơn Nam. Để kịp giờ, ta nghe thêm ý kiến của những người khác nhé.', '... and another thing I want to add is ...', 'Nam, please stop talking.'],
    ['Bạn ngăn cuộc tranh luận trở nên cá nhân.', "Let's keep the focus on the proposal rather than on individuals.", 'Ta hãy tập trung vào đề xuất thay vì vào cá nhân.', "Frankly, Hoa's team always gets this wrong.", 'Calm down, both of you.'],
    ['Bạn đề nghị bàn vấn đề phát sinh vào dịp khác.', "That's an important point—could we park it and come back to it next week?", 'Đó là điểm quan trọng. Ta tạm gác lại và bàn vào tuần sau được không?', 'What about the office move? We should talk about that too.', 'Not today. Off topic.'],
    ['Bạn chốt người phụ trách và hạn chót.', 'So, to confirm: Lan owns this, with a deadline of the 15th.', 'Vậy xin xác nhận: Lan phụ trách, hạn chót là ngày 15.', 'OK, I think we all agree on that.', "Lan, it's yours. Don't be late."],
  ] },
  { topic: 'Huấn luyện nhân viên', can: 'Đặt câu hỏi gợi mở để nhân viên tự tìm giải pháp', lines: [
    ['Bạn hỏi nhân viên mục tiêu thực sự của họ.', 'What would success look like for you in this role?', 'Với bạn, thành công ở vị trí này trông như thế nào?', "I'm not sure where my career is going.", 'Just do your job well.'],
    ['Bạn giúp họ nhìn lại trở ngại.', "What's getting in the way of that right now?", 'Hiện điều gì đang cản trở bạn đạt được điều đó?', 'I want to lead projects, but it never happens.', "Maybe you're not ready."],
    ['Bạn khuyến khích họ tự đề xuất bước đi.', 'What’s one step you could take this week?', 'Tuần này bạn có thể làm một bước nhỏ nào?', 'I suppose I could ask for more responsibility.', "Here's what you should do."],
    ['Bạn cam kết hỗ trợ.', 'How can I best support you with that?', 'Tôi có thể hỗ trợ bạn tốt nhất thế nào?', "I'll talk to the project director next week.", 'Good luck with that.'],
  ] },
  { topic: 'Tuân thủ và đạo đức', can: 'Nêu lo ngại về tuân thủ một cách thẳng thắn mà chuyên nghiệp', lines: [
    ['Bạn bày tỏ lo ngại về một khoản quà tặng lớn.', "I'm uncomfortable accepting a gift of that value from a supplier.", 'Tôi thấy không ổn khi nhận món quà giá trị như vậy từ nhà cung cấp.', 'The supplier sent you a new phone as a thank-you.', 'That looks like a bribe.'],
    ['Bạn đề nghị tham khảo bộ phận pháp chế.', 'I think we should run this past the legal team first.', 'Tôi nghĩ ta nên hỏi ý kiến bộ phận pháp chế trước.', "Let's just sign it. It's standard.", "This is probably illegal."],
    ['Bạn nhắc chính sách bảo mật dữ liệu.', 'Sharing that data externally could put us in breach of our privacy policy.', 'Chia sẻ dữ liệu đó ra bên ngoài có thể khiến ta vi phạm chính sách bảo mật.', 'Can you send the customer list to our partner?', 'No way, that’s private.'],
    ['Bạn đề nghị ghi lại quyết định cho minh bạch.', "For transparency, could we document the rationale for this decision?", 'Để minh bạch, ta ghi lại lý do của quyết định này được không?', "We don't need to write this down.", "Put it in writing or I won't agree."],
  ] },
  { topic: 'Đàm phán đa bên', can: 'Tìm điểm chung giữa nhiều bên có lợi ích khác nhau', lines: [
    ['Bạn tóm tắt lập trường của các bên.', 'If I understand correctly, each party has a different priority here.', 'Nếu tôi hiểu đúng, mỗi bên có một ưu tiên khác nhau ở đây.', 'We want speed, they want cost savings, and the regulator wants safety.', 'Everyone wants something different.'],
    ['Bạn đề xuất phương án cân bằng.', 'Would a phased approach address all three concerns?', 'Một cách tiếp cận theo giai đoạn có giải quyết được cả ba mối lo không?', 'Is there any option that works for everyone?', "Someone will have to give up."],
    ['Bạn đề nghị nghỉ giải lao để các bên tham vấn.', 'Perhaps this would be a good moment to take a short break and consult.', 'Có lẽ đây là lúc phù hợp để nghỉ ngắn và trao đổi nội bộ.', "We need to discuss this with our CEO.", "Hurry up and decide."],
    ['Bạn xác nhận những điểm đã thống nhất.', "Let's capture the points we've agreed on before we tackle the rest.", 'Ta ghi lại các điểm đã thống nhất trước khi xử lý phần còn lại.', 'We still disagree on several points.', "We'll never finish at this rate."],
  ] },
  { topic: 'Phát biểu tại hội nghị', can: 'Mở đầu, nhấn mạnh và kết thúc bài phát biểu chuyên nghiệp', lines: [
    ['Bạn mở đầu bằng một câu hỏi gợi suy nghĩ.', 'How many of us would trust a decision made entirely by an algorithm?', 'Bao nhiêu người trong chúng ta sẽ tin một quyết định hoàn toàn do thuật toán đưa ra?', 'Please welcome our next speaker.', "Hi. I'm going to talk about AI."],
    ['Bạn nhấn mạnh ý chính.', "If there’s one thing I'd like you to take away, it's this.", 'Nếu có một điều tôi muốn quý vị mang về, thì đó là điều này.', 'So what does all this mean for us?', 'Remember this, it’s important.'],
    ['Bạn dẫn số liệu để củng cố lập luận.', 'Recent research suggests that two in three projects exceed their budgets.', 'Nghiên cứu gần đây cho thấy cứ ba dự án thì có hai dự án vượt ngân sách.', "Is this really a common problem?", 'Everybody knows projects go over budget.'],
    ['Bạn cảm ơn và kết thúc.', 'Thank you for your attention. I look forward to the discussion.', 'Cảm ơn quý vị đã lắng nghe. Tôi rất mong được thảo luận.', 'We have about five minutes left.', "That's it. Bye."],
  ] },
  { topic: 'Quản lý đối tác chiến lược', can: 'Duy trì quan hệ đối tác khi có căng thẳng', lines: [
    ['Bạn ghi nhận giá trị của quan hệ hợp tác.', 'We greatly value the partnership we’ve built over the years.', 'Chúng tôi rất trân trọng mối quan hệ hợp tác đã xây dựng qua nhiều năm.', "Honestly, we're thinking of changing suppliers.", "Fine, go ahead."],
    ['Bạn đề nghị tìm hiểu nguyên nhân gốc rễ.', "Could you help us understand what's driving this?", 'Anh chị giúp chúng tôi hiểu điều gì dẫn tới việc này được không?', "We're not happy with recent service levels.", 'What did we do wrong this time?'],
    ['Bạn đề xuất cơ chế rà soát định kỳ.', 'Would quarterly reviews help us catch issues earlier?', 'Rà soát hằng quý có giúp ta phát hiện vấn đề sớm hơn không?', 'Problems only come up when it’s too late.', "You should have told us sooner."],
    ['Bạn cam kết hành động cụ thể.', "We'll assign a dedicated account manager starting next month.", 'Từ tháng sau chúng tôi sẽ cử một người quản lý tài khoản riêng.', 'What are you actually going to do about it?', "We'll try harder."],
  ] },
  { topic: 'Tái cấu trúc tổ chức', can: 'Thông báo thay đổi nhạy cảm một cách minh bạch và đồng cảm', lines: [
    ['Bạn thông báo tin khó một cách thẳng thắn.', "I want to be transparent: the two departments will be merged.", 'Tôi muốn minh bạch: hai phòng sẽ được sáp nhập.', 'There are rumours about a restructuring.', 'Yes, some of you will be moved.'],
    ['Bạn thừa nhận sự lo lắng của nhân viên.', 'I appreciate that this creates a lot of uncertainty.', 'Tôi hiểu điều này tạo ra nhiều bất an.', "People are really worried about their jobs.", 'Change is part of business.'],
    ['Bạn nói rõ điều đã quyết và điều chưa quyết.', "Some details are still being finalised, and I'll be honest about what we don't yet know.", 'Một số chi tiết vẫn đang được hoàn thiện, và tôi sẽ thẳng thắn về những gì ta chưa biết.', 'Will everyone keep their current role?', "I can't tell you that."],
    ['Bạn mời nhân viên gặp riêng để hỏi.', 'My door is open if you’d like to discuss this one-to-one.', 'Nếu muốn trao đổi riêng, các bạn cứ đến gặp tôi.', 'Can I ask about my own situation?', 'Email HR.'],
  ] },
]
