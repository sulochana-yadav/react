Arrays And Hashing

• Contains Duplicate

# n=int(input())
# arr=list(map(int,input().split()))
# seen={}
# dup=False
# for i in arr:
#     if i in seen:
#         dup=True
#         break
#     seen[i]=1
# print(dup)
Valid Anagram

# s1=input()
# s2=input()
# if sorted(s1)==sorted(s2):
#     print("true")
# else:
#     print("false")
• Two Sum
# nums=list(map(int,input().split()))
# target=int(input())
# for i in range(len(nums)):
#     for j in range(i+1,len(nums)):
#         if nums[i]+nums[j]==target:
#             print([i,j])

 Group Anagrams

# from typing import List
# d={}
# sts=input().split()
# for st in sts:
#     key=''.join(sorted(st))
#     if key in d:
#         d[key].append(st)
#     else:
#         d[key]=[st]
# res=[]
# for key in d:
#     res.append(d[key])
# print(res)

• Top K Frequent Elements

# from collections import Counter
# nums=list(map(int,input().split()))
# k=int(input())
# c=Counter(nums)
# temp=[]
# for i in c.items():
#     temp.append(list(i))
# temp.sort(key=lambda x:x[1] ,reverse=True)
# res=[]
# for i in range(k):
#     res.append(temp[i][0])
# print(res)

 Product of Array Except Self

# nums=list(map(int,input().split()))
# n=len(nums)
# res=[1]*n
# left=1
# for i in range(n):
#     res[i]=left
#     left*=nums[i]
# right=1
# for i in range(n-1,-1,-1):
#     res[i]*=right
#     right*=nums[i]
# print(res)


 Longest Consecutive Sequence           

# nums=list(map(int,input().split()))
# if not nums:
#     print(0)
# else:
#     nums.sort()
#     cur=res=1
#     for i in range(1,len(nums)):
#         if nums[i]==nums[i-1]:
#             continue
#         if nums[i]==nums[i-1]+1:
#             cur+=1
#         else:
#             cur=1
#         res=max(res,cur)
#     print(res)

• Encode and Decode Strings


# encode
# strs=input().split()
# encoded=""
# for s in strs:
#     encoded+=str(len(s))+"#"+s
# print(encoded)  

#decode
# s=input().strip()
# i=0
# decoded=[]
# while i<len(s):
#     j=i
#     while s[j]!="#":
#         j+=1
#     length=int(s[i:j])
# # read the actual string
#     start=j+1
#     end=start+length
#     decoded.append(s[start:end])
# # move i to next block
#     i=end
# print(decoded)
    
    









