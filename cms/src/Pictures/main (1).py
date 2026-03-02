

# heights=list(map(int,input().split()))
# res=0
# stack=[-1]
# heights.append(0)
# for i in range(len(heights)):
#     while stack and heights[i]<heights[stack[-1]]:
#         h=heights[stack[-1]]
#         stack.pop()
#         w=i-stack[-1]-1
#         res=max(res,w*h)
#     stack.append(i)
# print(res)

# target=int(input().strip())
# positions=list(map(int,input().split()))
# speeds=list(map(int,input().split()))
# pairs=list(zip(positions,speeds))
# pairs.sort(key=lambda x:x[0],reverse=True)
# fleets=0
# lasttime=-1.0
# for pos,spd in pairs:
#     time=(target-pos)/spd
#     if time >lasttime:
#         fleets+=1
#         lasttime=time
# print(fleets)


# temperatures=list(map(int,input().split()))
# n=len(temperatures)
# answer=[0]*n
# stack=[]
# for i in range(n):
#     while stack and temperatures[i]>temperatures[stack[-1]]:
#         prev=stack.pop()
#         answer[prev]=i-prev
#     stack.append(i)
# print(answer)

 
# tokens = input().split()

# stack = []
# for t in tokens:
#     if t in {"+", "-", "*", "/"}:
#         b = stack.pop()
#         a = stack.pop()
#         if t == "+":
#             stack.append(a + b)
#         elif t == "-":
#             stack.append(a - b)
#         elif t == "*":
#             stack.append(a * b)
#         else:  # division, must truncate toward zero
#             stack.append(int(a / b))
#     else:
#         stack.append(int(t))

# print(stack[-1])

# s = input().strip()

# st = []

# valid = True

# for i in s:
#     if i in '({[':
#         st.append(i)
#     else:
#         if not st:
#             valid = False
#             break
#         b = st.pop()
#         if b == '{' and i != '}':
#             valid = False
#             break
#         if b == '[' and i != ']':
#             valid = False
#             break
#         if b == '(' and i != ')':
#             valid = False
#             break
# print(valid and not st)



